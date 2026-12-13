/**
 * `record_lock_apply_homes` with a pinned `generation` on three real nodes: an apply built before a
 * membership change refuses itself, with `stale` in its answer, instead of re-homing the removed node.
 * The first node holds an apply it coordinates before activating, the third before staging, each until
 * the test writes its release file; the second takes every other call.
 */
import { suite, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { waitForCondition } from './clusterShared.mjs';
import {
	DB,
	apply,
	assertLocks,
	connectMesh,
	currentRow,
	nodeNames,
	operation,
	startNode,
	stopNode,
	waitForProvableDrain,
} from './recordLockShared.mjs';

const applyHomes = (node, fields) => operation(node, { operation: 'record_lock_apply_homes', database: DB, ...fields });

function waitForFile(path, description) {
	return waitForCondition(async () => existsSync(path) || undefined, { timeoutMs: 60_000, description });
}

suite(
	'record_lock_apply_homes: a pinned generation refuses itself once the cluster passed it',
	{ timeout: 600_000 },
	(ctx) => {
		const contexts = [];
		let holds;
		let nodes;
		let names;
		let first, second, third;

		before(async () => {
			holds = await mkdtemp(join(tmpdir(), 'record-lock-stale-'));
			const started = await Promise.allSettled([
				startNode(ctx.name, {
					HARPER_TEST_RECORD_LOCK_APPLY_HOLD_FILE: join(holds, 'activate'),
					HARPER_TEST_RECORD_LOCK_APPLY_HOLD_BEFORE: 'activate',
				}),
				startNode(ctx.name),
				startNode(ctx.name, {
					HARPER_TEST_RECORD_LOCK_APPLY_HOLD_FILE: join(holds, 'stage'),
					HARPER_TEST_RECORD_LOCK_APPLY_HOLD_BEFORE: 'stage',
				}),
			]);
			for (const result of started) if (result.status === 'fulfilled') contexts.push(result.value);
			const failed = started.find((result) => result.status === 'rejected');
			if (failed) throw failed.reason;
			nodes = contexts.map((c) => c.harper);
			await connectMesh(nodes);
			names = await nodeNames(nodes);
			[first, second, third] = names;
			names = [...names].sort();
			await waitForProvableDrain(nodes);
			const bootstrap = await apply(nodes[1], { homes: [first, second] });
			assert.equal(bootstrap.outcome, 'activated', JSON.stringify(bootstrap));
			assert.equal(bootstrap.generation, 1);
		});

		after(async () => {
			for (const c of contexts) await stopNode(c);
			if (holds) await rm(holds, { recursive: true, force: true });
		});

		test('an apply overtaken while it waits to activate refuses at activation, and the newer map stays active', async () => {
			// Built when the cluster stood at generation 1: add the third node.
			const pending = applyHomes(nodes[0], { homes: names, generation: 2 });
			await waitForFile(join(holds, 'activate.arrived'), 'the first apply to stage and wait before activating');
			for (const node of nodes) assert.equal((await currentRow(node)).staged?.generation, 2);
			// The removal of the third node, applied meanwhile through another node.
			const removal = await apply(nodes[1], { homes: [first, second], quiesce: names });
			assert.equal(removal.outcome, 'activated', JSON.stringify(removal));
			assert.equal(removal.generation, 3);
			await writeFile(join(holds, 'activate'), '');
			const { status, body } = await pending;
			assert.equal(status, 503, JSON.stringify(body));
			assert.equal(body.outcome, 'incomplete');
			assert.deepEqual(body.stale, { step: 'activate', currentGeneration: 3, nodes: names });
			assert.match(body.error, /^generation 2 is stale/);
			for (const node of nodes.slice(0, 2)) {
				const row = await currentRow(node);
				assert.equal(row.active?.generation, 3);
				assert.deepEqual(row.active.homes, [first, second].sort());
			}
			assert.equal((await currentRow(nodes[2])).staged?.generation, 3, 'the removed node stays staged out');
			await assertLocks(nodes.slice(0, 2), 200, 'generation 3 serves locks');
		});

		test('the same apply delivered after the removal refuses before staging and writes nothing', async () => {
			const rows = await Promise.all(nodes.map(currentRow));
			const { status, body } = await applyHomes(nodes[1], { homes: names, generation: 2 });
			assert.equal(status, 409, JSON.stringify(body));
			assert.equal(body.outcome, 'refused');
			assert.deepEqual(body.stale, { step: 'survey', currentGeneration: 3, nodes: names });
			for (const name of names) assert.equal(body.nodes[name].stage, undefined);
			assert.deepEqual(await Promise.all(nodes.map(currentRow)), rows);
		});

		test('without a generation the same apply opens the next one and re-homes the removed node, as before', async () => {
			const report = await apply(nodes[1], { homes: names });
			assert.equal(report.outcome, 'activated', JSON.stringify(report));
			assert.equal(report.generation, 4);
			assert.equal(report.stale, undefined);
			for (const node of nodes) assert.equal((await currentRow(node)).active?.generation, 4);
		});

		test('an apply overtaken between its survey and its stage refuses at staging', async () => {
			// Built at generation 4: remove the second node.
			const pending = applyHomes(nodes[2], { homes: [first, third], quiesce: names, generation: 5 });
			await waitForFile(join(holds, 'stage.arrived'), 'the apply to survey and wait before staging');
			// Another change, removing the first node instead, wins the next generation.
			const other = await apply(nodes[1], { homes: [second, third], quiesce: names });
			assert.equal(other.outcome, 'activated', JSON.stringify(other));
			assert.equal(other.generation, 5);
			await writeFile(join(holds, 'stage'), '');
			const { status, body } = await pending;
			assert.equal(status, 503, JSON.stringify(body));
			assert.equal(body.outcome, 'incomplete');
			assert.deepEqual(body.stale, { step: 'stage', currentGeneration: 5, nodes: names });
			for (const name of names) assert.equal(body.nodes[name].stage.action, 'failed');
			for (const node of nodes.slice(1)) {
				const row = await currentRow(node);
				assert.equal(row.active?.generation, 5);
				assert.deepEqual(row.active.homes, [second, third].sort());
			}
			await assertLocks(nodes.slice(1), 200, 'generation 5 serves locks');
		});
	}
);
