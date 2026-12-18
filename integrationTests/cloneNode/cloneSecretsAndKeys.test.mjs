/**
 * A node that joins a cluster must be able to use what the join delivered, on every worker, without
 * a restart: the leader's stored secrets, the cluster's secrets key, and the leader's JWT keys.
 *
 * The leader runs file-tier custody (the default), a deployed component that reads a scoped secret
 * and a `processEnv` secret, and JWT auth. Two joins are checked against it:
 *
 *  - a certificate-auth clone, which is the only join that may fetch the cluster's secrets key. Its
 *    worker is asked for a Bearer token while clone setup is held open, so it has cached the
 *    install's own JWT keys before the leader's replace them, as a worker under traffic would.
 *  - `add_node` from a node that is already running and holds the same secrets key. Its worker is
 *    not replaced, so it learns of the copied secrets only if the base copy tells it.
 *
 * Every node runs one HTTP worker (the harness default), so each probe is answered by that worker:
 * how connections spread over several workers differs by platform.
 */
import { suite, test, before, after } from 'node:test';
import assert from 'node:assert';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { startHarper, killHarper, getNextAvailableLoopbackAddress, targz } from '@harperfast/integration-testing';
import { readLog, sendOperation, stopAndTeardownNodes, waitForCondition } from '../cluster/clusterShared.mjs';

process.env.HARPER_INTEGRATION_TEST_INSTALL_SCRIPT = join(import.meta.dirname, '..', '..', 'dist', 'bin', 'harper.js');

const FIXTURE = join(import.meta.dirname, 'fixture-secrets-probe');
const PROJECT = 'secrets-probe';
const SCOPED = 'scoped-value-from-the-leader';
const GLOBAL = 'global-value-from-the-leader';
const LATE_GLOBAL = 'global-value-set-while-the-clone-was-down';
// Long enough to ask the worker for a Bearer token between the clone's first worker restart and its key fetch.
const SETUP_HOLD_MS = 10_000;
// The clone's first copied batch of the system database stays uncommitted this long. The whole copy has
// arrived well before then, and setup is over, so a clone that took arrival for readiness would be Available
// about halfway through.
const COPY_COMMIT_HOLD_MS = 30_000;
const CUSTODY_KEY_FILE = /^envSecrets\..+\.private\.pem$/;

const nodeConfig = (hostname) => ({
	analytics: { aggregatePeriod: -1 },
	logging: { colors: false, stdStreams: false, level: 'debug' },
	replication: { securePort: hostname + ':9933' },
});

const basic = (node) => 'Basic ' + Buffer.from(`${node.admin.username}:${node.admin.password}`).toString('base64');

async function probe(node, authorization, signal = AbortSignal.timeout(30_000)) {
	const response = await fetch(`${node.httpURL}/SecretsProbe/`, { signal, headers: { Authorization: authorization } });
	const text = await response.text();
	let body;
	try {
		body = JSON.parse(text);
	} catch {
		body = text;
	}
	return { status: response.status, body };
}

async function probeWorker(node, authorization) {
	const { status, body } = await probe(node, authorization);
	assert.equal(status, 200, `${node.hostname} answered ${status}: ${JSON.stringify(body)}`);
	return body;
}

async function mintToken(node) {
	const { operation_token: token } = await sendOperation(node, {
		operation: 'create_authentication_tokens',
		username: node.admin.username,
		password: node.admin.password,
	});
	return token;
}

async function deployProbe(node) {
	await sendOperation(node, {
		operation: 'deploy_component',
		project: PROJECT,
		payload: await targz(FIXTURE),
		restart: true,
	});
	// The deploy restarts the one HTTP worker, so a request in that gap is refused rather than answered.
	await waitForCondition(
		async (signal) => (await probe(node, basic(node), signal).catch(() => undefined))?.status === 200,
		{ timeoutMs: 120_000, description: `${node.hostname} to serve the probe component` }
	);
}

const availability = async (node, signal) =>
	(await sendOperation(node, { operation: 'get_status', id: 'availability' }, { signal }).catch(() => undefined))
		?.status;

const custodyKeyFiles = (node) =>
	readdirSync(join(node.dataRootDir, 'keys')).filter((file) => CUSTODY_KEY_FILE.test(file));

suite('A joining node receives secrets and keys on every worker', { timeout: 900_000 }, (ctx) => {
	const contexts = [];
	let leader;

	async function newContext() {
		const context = { name: ctx.name, harper: { hostname: await getNextAvailableLoopbackAddress() } };
		contexts.push(context);
		return context;
	}

	before(async () => {
		const context = await newContext();
		await startHarper(context, {
			config: nodeConfig(context.harper.hostname),
			env: { HARPER_NO_FLUSH_ON_EXIT: true },
		});
		leader = context.harper;
		await deployProbe(leader);
		await sendOperation(leader, {
			operation: 'set_secret',
			name: 'CLONE_PROBE_SCOPED',
			value: SCOPED,
			grants: [PROJECT],
		});
		await sendOperation(leader, {
			operation: 'set_secret',
			name: 'CLONE_PROBE_GLOBAL',
			value: GLOBAL,
			processEnv: true,
		});
		assert.equal((await probeWorker(leader, basic(leader))).scoped, SCOPED, 'the leader reads the scoped secret');
	});

	after(async () => {
		await stopAndTeardownNodes(contexts.map((context) => context.harper));
	});

	test('a certificate-auth clone is Available only once its worker holds the cloned keys and secrets', async () => {
		const context = await newContext();
		// Joining has the leader sign this node's certificate and record it, which a certificate clone relies on.
		await startHarper(context, {
			config: nodeConfig(context.harper.hostname),
			env: { HARPER_NO_FLUSH_ON_EXIT: true },
		});
		const joined = context.harper;
		const leaderToken = await mintToken(leader);
		await sendOperation(joined, {
			operation: 'add_node',
			hostname: leader.hostname,
			authorization: 'Bearer ' + leaderToken,
			rejectUnauthorized: false,
		});
		await killHarper(context);
		// That first start generated a secrets key of this node's own, which the clone starts up holding.
		const ownKeyFiles = custodyKeyFiles(joined);
		const leaderKeyFiles = custodyKeyFiles(leader);
		assert.equal(leaderKeyFiles.length, 1, 'the leader holds one file-tier secrets key');
		assert.equal(ownKeyFiles.length, 1, 'the joining node holds one file-tier secrets key');
		assert.notDeepEqual(ownKeyFiles, leaderKeyFiles, "and it is not the leader's");

		// Replicates only during the clone, after the worker that boots with it has loaded its components.
		await sendOperation(leader, {
			operation: 'set_secret',
			name: 'CLONE_PROBE_GLOBAL_LATE',
			value: LATE_GLOBAL,
			processEnv: true,
		});

		await startHarper(context, {
			config: nodeConfig(joined.hostname),
			env: {
				HDB_LEADER_URL: `https://${leader.hostname}:9925`,
				ALLOW_SELF_SIGNED: true,
				HARPER_NO_FLUSH_ON_EXIT: true,
				CLONE_SIMULATE_SETUP_DELAY_MS: SETUP_HOLD_MS,
				HARPER_TEST_COPY_COMMIT_DELAY_ONCE_DB: 'system',
				HARPER_TEST_COPY_COMMIT_DELAY_MS: COPY_COMMIT_HOLD_MS,
			},
		});
		// A restart is a new handle: with a log directory configured, each start logs to its own.
		const clone = context.harper;
		assert.notEqual(await availability(clone), 'Available', 'the clone starts out not Available');

		// The worker serving now was started before the key fetch, which the hold is keeping back.
		await waitForCondition(async () => (await readLog(clone)).includes('Response from set node'), {
			timeoutMs: 180_000,
			pollMs: 100,
			description: 'the clone to join the leader',
		});
		// The hold's own log line dates its start, so a slow sighting of it cannot shorten what is measured.
		let copyCommitHeldAt;
		await waitForCondition(
			async () => {
				const held = /^(\S+Z) .*delaying first base-copy commit/m.exec(await readLog(clone));
				copyCommitHeldAt = held && Date.parse(held[1]);
				return Number.isFinite(copyCommitHeldAt);
			},
			{
				timeoutMs: 60_000,
				pollMs: 100,
				description: "the clone's copy of the system database to reach its held commit",
			}
		);
		const early = await probe(clone, basic(clone));
		assert.equal(early.status, 200, JSON.stringify(early.body));
		assert.equal(
			(await probe(clone, 'Bearer ' + leaderToken)).status,
			401,
			"the worker verified the leader's token against the install's own JWT keys, and now caches them"
		);
		assert.notEqual(await availability(clone), 'Available', 'still not Available while key setup is held');

		await waitForCondition(async (signal) => (await availability(clone, signal)) === 'Available', {
			timeoutMs: 300_000,
			description: 'the clone to become Available',
		});

		const availableAfterMs = Date.now() - copyCommitHeldAt;
		assert.ok(
			availableAfterMs >= COPY_COMMIT_HOLD_MS,
			`the clone reported Available ${availableAfterMs}ms into a ${COPY_COMMIT_HOLD_MS}ms hold on its system copy's commit`
		);

		// From here on nothing restarts the clone or its worker.
		const answer = await probeWorker(clone, basic(clone));
		assert.notEqual(answer.threadId, early.body.threadId, 'the worker that booted before the keys arrived is gone');
		assert.equal(answer.scoped, SCOPED, 'the worker decrypts the scoped secret through the accessor');
		assert.equal(answer.subscribed, SCOPED, 'the worker is handed the scoped secret by secrets.subscribe');
		assert.equal(answer.globalAtLoad, GLOBAL, 'the worker loaded its components with the processEnv secret set');
		assert.equal(
			answer.lateGlobalAtLoad,
			LATE_GLOBAL,
			'the worker loaded its components after the secret set during the clone had replicated'
		);

		const cloneToken = await mintToken(clone);
		for (const [issuer, token] of [
			['the leader', leaderToken],
			['the clone', cloneToken],
		]) {
			const { status, body } = await probe(clone, 'Bearer ' + token);
			assert.equal(status, 200, `the clone's worker accepts a token minted by ${issuer}: ${JSON.stringify(body)}`);
		}
		assert.equal(
			(await probe(leader, 'Bearer ' + cloneToken)).status,
			200,
			"the leader accepts the clone's token, so the clone signs with the cluster's key"
		);

		assert.deepEqual(
			custodyKeyFiles(clone).sort(),
			[...ownKeyFiles, ...leaderKeyFiles].sort(),
			"the clone holds the leader's secrets key beside its own"
		);
		const publicKey = (node) => sendOperation(node, { operation: 'get_secrets_public_key' });
		assert.equal(
			(await publicKey(clone)).fingerprint,
			(await publicKey(leader)).fingerprint,
			"the clone encrypts new secrets with the cluster's key"
		);

		await waitForCondition(
			async (signal) => (await sendOperation(clone, { operation: 'get_configuration' }, { signal })).cloned === true,
			{ description: 'the clone to be marked cloned' }
		);
		const log = await readLog(clone);
		assert.doesNotMatch(log, /restricted to node-identity requests/, 'the leader served its secrets key to the clone');
		assert.ok(!log.includes('-----BEGIN PRIVATE KEY-----'), 'no private key reached the debug log of the clone');
		assert.ok(
			!(await readLog(leader)).includes('-----BEGIN PRIVATE KEY-----'),
			'no private key reached the debug log of the leader'
		);
	});

	test('a running node that joins by add_node sees copied secrets on the worker it never restarted', async () => {
		const [keyFile] = custodyKeyFiles(leader);
		const context = await newContext();
		// The injected tier is how a platform hands every node the cluster's key, so this node can decrypt on arrival.
		await startHarper(context, {
			config: nodeConfig(context.harper.hostname),
			env: {
				HARPER_NO_FLUSH_ON_EXIT: true,
				HARPER_SECRETS_PRIVATE_KEY_B64: readFileSync(join(leader.dataRootDir, 'keys', keyFile)).toString('base64'),
			},
		});
		const node = context.harper;
		await deployProbe(node);
		const before = await probeWorker(node, basic(node));
		assert.equal(before.subscribed ?? null, null, 'no secret exists on this node before it joins');

		await sendOperation(node, {
			operation: 'add_node',
			hostname: leader.hostname,
			rejectUnauthorized: false,
			isLeader: true,
			authorization: leader.admin,
		});

		let last;
		await waitForCondition(
			async (signal) => {
				({ body: last } = await probe(node, basic(node), signal));
				return last?.scoped === SCOPED && last.subscribed === SCOPED;
			},
			{
				timeoutMs: 120_000,
				pollMs: 100,
				description: () => `${node.hostname} to read the leader's scoped secret (last answer ${JSON.stringify(last)})`,
			}
		);
		assert.equal(last.threadId, before.threadId, 'the worker that was serving before the join answered');
	});
});
