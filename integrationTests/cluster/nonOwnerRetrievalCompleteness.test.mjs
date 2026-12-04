import { suite, test, before, after } from 'node:test';
import assert from 'node:assert';
import { existsSync } from 'node:fs';
import { basename, join } from 'node:path';
import { cp, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { setTimeout as delay } from 'node:timers/promises';
import { startHarper, getNextAvailableLoopbackAddress } from '@harperfast/integration-testing';
import { readLog, stopAndTeardownNodes, waitForCondition } from './clusterShared.mjs';

process.env.HARPER_INTEGRATION_TEST_INSTALL_SCRIPT = join(import.meta.dirname, '..', '..', 'dist', 'bin', 'harper.js');
const FIXTURE = join(import.meta.dirname, 'fixture-non-owner-retrieval');

const basic = (node) => 'Basic ' + Buffer.from(`${node.admin.username}:${node.admin.password}`).toString('base64');

async function operation(node, body, signal = AbortSignal.timeout(30_000)) {
	const response = await fetch(node.operationsAPIURL, {
		method: 'POST',
		headers: { 'Authorization': basic(node), 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
		signal,
	});
	const result = await response.json();
	assert.equal(response.status, 200, JSON.stringify(result));
	return result;
}

async function request(node, path, { method = 'GET', body, anonymous = false, signal } = {}) {
	const response = await fetch(`${node.httpURL}/${path}`, {
		method,
		headers: { ...(anonymous ? {} : { Authorization: basic(node) }), 'Content-Type': 'application/json' },
		...(body === undefined ? {} : { body: JSON.stringify(body) }),
		signal: signal ?? AbortSignal.timeout(30_000),
	});
	const text = await response.text();
	let data;
	try {
		data = JSON.parse(text);
	} catch {
		data = text;
	}
	return { status: response.status, data };
}

async function shardingState(node, signal) {
	return (await operation(node, { operation: 'cluster_status' }, signal)).sharding?.data?.state;
}

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

suite('A non-owner retrieval socket across a sharding-completeness change', { timeout: 300_000 }, (ctx) => {
	const contexts = [0, 1].map(() => ({ name: ctx.name }));
	const [reader, owner] = [0, 1].map((i) => () => contexts[i].harper);
	let holdDirectory;

	before(async () => {
		holdDirectory = await mkdtemp(
			join(process.env.HARPER_INTEGRATION_TEST_INSTALL_PARENT_DIR || tmpdir(), 'retrieval-completeness-hold-')
		);
		for (const context of contexts) {
			context.harper = { hostname: await getNextAvailableLoopbackAddress() };
			context.harper.dataRootDir = await mkdtemp(
				join(process.env.HARPER_INTEGRATION_TEST_INSTALL_PARENT_DIR || tmpdir(), 'harper-integration-test-')
			);
			await cp(FIXTURE, join(context.harper.dataRootDir, 'components', basename(FIXTURE)), { recursive: true });
		}
		await Promise.all(
			contexts.map((context, shard) =>
				startHarper(context, {
					config: {
						authentication: { authorizeLocal: false },
						analytics: { aggregatePeriod: -1 },
						logging: { colors: false, stdStreams: false, level: 'warn' },
						replication: {
							// the HTTP worker holds no subscription, so its only socket to the owner is the retrieval socket
							threads: 1,
							securePort: context.harper.hostname + ':9933',
							shard,
							shards: [0, 1],
							pingInterval: 500,
							pingTimeout: 3000,
							databases: '*',
						},
					},
					// the reader's threads learn of its completeness change for data only when the test releases it
					env: shard
						? {}
						: {
								HARPER_TEST_HOLD_SHARDING_BROADCAST_DB: 'data',
								HARPER_TEST_HOLD_SHARDING_BROADCAST_DIR: holdDirectory,
							},
				})
			)
		);
		const { operation_token: token } = await operation(owner(), {
			operation: 'create_authentication_tokens',
			authorization: owner().admin,
		});
		await operation(reader(), {
			operation: 'add_node',
			hostname: owner().hostname,
			authorization: 'Bearer ' + token,
			rejectUnauthorized: false,
		});
	});

	after(async () => {
		try {
			if (holdDirectory) await writeFile(join(holdDirectory, 'release'), '');
		} finally {
			await stopAndTeardownNodes(contexts.map((context) => context.harper));
		}
	});

	test("the reader's own completeness change leaves its HTTP worker's retrieval socket open", async () => {
		// two keys only the owner holds: each read below is a cold fetch from the owner
		const ids = [];
		for (let i = 0; ids.length < 2; i++) {
			assert.ok(i < 64, 'no two keys the owner alone holds');
			const owners = await waitForCondition(
				async (signal) => {
					const { status, data } = await request(owner(), `Owners/plain-${i}`, { signal });
					return status === 200 && Array.isArray(data) && data;
				},
				{ description: "the owner's shard map" }
			);
			if (owners.length === 1 && owners[0] === owner().hostname) ids.push(`plain-${i}`);
		}
		for (const id of ids)
			await waitForCondition(
				async (signal) => {
					const { status } = await request(owner(), `Plain/${id}`, { method: 'PUT', body: { id, body: id }, signal });
					return status >= 200 && status < 300;
				},
				{ description: 'the owner to accept the write' }
			);
		await waitForCondition(
			async (signal) => {
				const { status, data } = await request(reader(), `PublicPlain/${ids[0]}`, { anonymous: true, signal });
				return status === 200 && data.body === ids[0];
			},
			{ description: 'the reader to fetch the row from the owner' }
		);
		await waitForCondition(() => existsSync(join(holdDirectory, 'held')), {
			description: "the reader's completeness change for data to hold",
		});
		assert.notEqual(await shardingState(reader()), 'available', 'the reader finished its change while held');

		await writeFile(join(holdDirectory, 'release'), '');
		await waitForCondition(
			async () =>
				/\[http\/\d+\] \[warn\]: \[test\] handled the sharding baseline broadcast for db "data"/.test(
					await readLog(reader())
				),
			{ description: "the reader's HTTP worker to handle its completeness change" }
		);
		const response = await request(reader(), `PublicPlain/${ids[1]}`, { anonymous: true });
		assert.equal(response.status, 200, JSON.stringify(response));
		assert.equal(response.data.body, ids[1]);
		// asserting a non-event: give the HTTP worker time to act on the change if it were going to
		await delay(1000);
		const log = await readLog(reader());
		const fromOwner = `wss://${escape(owner().hostname)}:9933`;
		assert.doesNotMatch(
			log,
			new RegExp(`\\[http/\\d+\\] \\[warn\\] \\[replication\\]: Disconnected from ${fromOwner} \\(db: "data"\\)`),
			"the HTTP worker's retrieval socket was closed"
		);
		assert.doesNotMatch(
			log,
			new RegExp(`\\[http/\\d+\\] \\[warn\\] \\[replication\\]: Connected to ${fromOwner}, db: data`),
			'the read reopened a retrieval socket'
		);
	});
});
