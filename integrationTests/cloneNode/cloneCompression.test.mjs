/**
 * harper-pro#1547: a clone opens RocksDB under the codec its configuration names. RocksDB's codec is fixed for the
 * process at the first open, so a token clone has to adopt the leader's `storage.compression` before it installs; a
 * clone that opened under another codec stops before it creates a user database or joins replication.
 */
import { suite, test, before, after } from 'node:test';
import { deepEqual, equal, match, ok } from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import yaml from 'yaml';
import { startHarper, killHarper, getNextAvailableLoopbackAddress } from '@harperfast/integration-testing';
import { readLog, sendOperation, stopAndTeardownNodes, waitForCondition } from '../cluster/clusterShared.mjs';

process.env.HARPER_INTEGRATION_TEST_INSTALL_SCRIPT = join(import.meta.dirname, '..', '..', 'dist', 'bin', 'harper.js');

const DATABASE = 'data';
const TABLE = 'CompressionItem';

const nodeConfig = (hostname, extra = {}) => ({
	analytics: { aggregatePeriod: -1 },
	logging: { colors: false },
	replication: { port: hostname + ':9933', securePort: null },
	...extra,
});

/** The `compression=` setting of every column family in every OPTIONS file of `database`, which must have some. */
function codecsOf(node, database) {
	const directory = join(node.dataRootDir, 'database', database);
	const codecs = new Set();
	for (const file of readdirSync(directory).filter((name) => name.startsWith('OPTIONS-'))) {
		for (const line of readFileSync(join(directory, file), 'utf8').split('\n')) {
			const setting = line.match(/^\s*compression=(\w+)/);
			if (setting) codecs.add(setting[1]);
		}
	}
	ok(codecs.size > 0, `${node.hostname} has no OPTIONS file naming a codec for ${database}`);
	return [...codecs];
}

async function startLeader(ctx, extraConfig) {
	const leaderCtx = { name: ctx.name, harper: { hostname: await getNextAvailableLoopbackAddress() } };
	await startHarper(leaderCtx, { config: nodeConfig(leaderCtx.harper.hostname, extraConfig) });
	const leader = leaderCtx.harper;
	await sendOperation(leader, { operation: 'create_table', database: DATABASE, table: TABLE, primary_key: 'id' });
	await sendOperation(leader, {
		operation: 'insert',
		database: DATABASE,
		table: TABLE,
		records: [{ id: 'seeded', value: 'from the leader' }],
	});
	return leader;
}

async function cloneEnv(leader) {
	const { operation_token } = await sendOperation(leader, {
		operation: 'create_authentication_tokens',
		username: leader.admin.username,
		password: leader.admin.password,
	});
	return {
		HDB_LEADER_URL: `http://${leader.hostname}:9925`,
		HDB_LEADER_TOKEN: operation_token,
		ALLOW_SELF_SIGNED: true,
	};
}

async function availability(node, signal) {
	const status = await sendOperation(node, { operation: 'get_status', id: 'availability' }, { signal }).catch(
		() => null
	);
	return status?.status;
}

async function waitForClonedRecord(node) {
	await waitForCondition(async (signal) => (await availability(node, signal)) === 'Available', {
		timeoutMs: 180_000,
		pollMs: 2_000,
		description: `${node.hostname} to become Available`,
	});
	await waitForCondition(
		async (signal) => {
			const rows = await sendOperation(
				node,
				{ operation: 'search_by_id', database: DATABASE, table: TABLE, ids: ['seeded'], get_attributes: ['*'] },
				{ signal }
			).catch(() => []);
			return rows.find((row) => row?.id === 'seeded');
		},
		{ timeoutMs: 90_000, description: `${TABLE}/seeded to arrive on ${node.hostname}` }
	);
	await waitForCondition(
		async (signal) => (await sendOperation(node, { operation: 'get_configuration' }, { signal })).cloned === true,
		{ timeoutMs: 60_000, description: `${node.hostname} to be marked cloned` }
	);
}

suite(
	'Clone Node - the clone opens RocksDB under its configured codec (harper-pro#1547)',
	{ timeout: 600_000 },
	(ctx) => {
		before(async () => {
			[ctx.uncompressedLeader, ctx.defaultLeader] = await Promise.all([
				startLeader(ctx, { storage: { compression: false } }),
				startLeader(ctx),
			]);
		});

		after(async () => {
			await stopAndTeardownNodes([ctx.uncompressedLeader, ctx.defaultLeader, ctx.freshClone, ctx.existingRootClone]);
		});

		test("a token clone into a fresh root writes every database under the leader's compression: false", async () => {
			const leader = ctx.uncompressedLeader;
			deepEqual(codecsOf(leader, 'system'), ['kNoCompression'], 'premise: the leader itself runs uncompressed');

			const cloneCtx = { name: ctx.name, harper: { hostname: await getNextAvailableLoopbackAddress() } };
			await startHarper(cloneCtx, { config: nodeConfig(cloneCtx.harper.hostname), env: await cloneEnv(leader) });
			ctx.freshClone = cloneCtx.harper;
			const clone = ctx.freshClone;
			await waitForClonedRecord(clone);

			equal((await sendOperation(clone, { operation: 'get_configuration' })).storage.compression, false);
			deepEqual(codecsOf(clone, 'system'), ['kNoCompression']);
			deepEqual(codecsOf(clone, DATABASE), ['kNoCompression']);
		});

		test('a clone whose running codec differs from its cloned config stops before joining, and a restart resumes it', async () => {
			const leader = ctx.defaultLeader;
			deepEqual(codecsOf(leader, 'system'), ['kLZ4Compression'], 'premise: the default leader runs lz4');
			const cloneCtx = { name: ctx.name, harper: { hostname: await getNextAvailableLoopbackAddress() } };
			const config = nodeConfig(cloneCtx.harper.hostname);
			await startHarper(cloneCtx, { config });
			ctx.existingRootClone = cloneCtx.harper;
			await killHarper(cloneCtx);
			// With no storage.compression in its file this root opens uncompressed, while the leader's default (true) is
			// what cloning writes there: the running codec and the written one disagree.
			const configPath = join(cloneCtx.harper.dataRootDir, 'harper-config.yaml');
			const document = yaml.parseDocument(readFileSync(configPath, 'utf8'));
			ok(document.deleteIn(['storage', 'compression']), 'premise: the installed config names storage.compression');
			writeFileSync(configPath, String(document));

			const env = await cloneEnv(leader);
			await startHarper(cloneCtx, { config, env });
			const clone = cloneCtx.harper;
			await waitForCondition(async () => (await readLog(clone)).includes('failed during setup'), {
				timeoutMs: 120_000,
				description: `${clone.hostname} to stop clone setup`,
			});
			match(await readLog(clone), /opened its databases with RocksDB compression 'none'.*configuration names 'lz4'/);
			equal(await availability(clone), 'Unavailable');
			const configuration = await sendOperation(clone, { operation: 'get_configuration' });
			equal(configuration.cloned, false);
			equal(configuration.storage.compression, true);
			const joined = await sendOperation(clone, { operation: 'cluster_status' });
			equal(
				(joined.connections ?? []).some((connection) => connection.name === leader.hostname),
				false,
				'the clone must not have joined the leader'
			);
			const described = await sendOperation(clone, { operation: 'describe_all' });
			equal(described[DATABASE], undefined, 'the clone must not have created the user database');

			await killHarper(cloneCtx);
			await startHarper(cloneCtx, { config, env });
			await waitForClonedRecord(cloneCtx.harper);
			deepEqual(codecsOf(cloneCtx.harper, DATABASE), ['kLZ4Compression']);
		});
	}
);
