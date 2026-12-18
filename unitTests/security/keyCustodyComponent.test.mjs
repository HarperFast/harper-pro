/**
 * Component-level custody behavior against the real core submodule:
 *  - startOnMainThread (injected tier): ingest + scrub, registerSecretCustody wiring (core's
 *    decryptor slot + deferred-env replay flush), workerData provider registration probe.
 *  - ambiguity refusal: injected material + on-disk key → no custody, explicit config demanded.
 *  - dormancy: no material anywhere → nothing registered, loadEnv skip/defer behavior intact.
 *  - get_key custody-name gate: served only to a certificate-admitted node whose dispatch bypasses
 *    authorization; a body bypass_auth, or either half alone, is refused; other keys unaffected.
 *  - regression (core owns get_secrets_public_key): Pro startup never registers that operation.
 */
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync, mkdirSync, readdirSync, readFileSync, utimesSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { generateKeyPairSync } from 'node:crypto';

function makePem() {
	return generateKeyPairSync('rsa', {
		modulusLength: 2048,
		publicKeyEncoding: { type: 'spki', format: 'pem' },
		privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
	}).privateKey;
}

describe('keyCustody component', () => {
	let baseDir;
	let server;
	let registeredOperations;
	let originalRegisterOperation;
	let core; // { registerSecretCustody, getSecretCustody, clearSecretCustody, getSecretDecryptor, clearSecretDecryptor, deferEncryptedEnvValue, getDeferredEncryptedEnvValues }
	let envelope; // { encryptEnvelope, fingerprintOf }
	let envFile; // { ENV_ENCRYPTED_PREFIX }
	let custodyModule;
	let fileModule;
	let injectedModule;
	let manageThreads;
	let getKeyExecute;

	let envMgr;
	let keysModule;
	let serverUtilities;

	before(async function () {
		this.timeout(60000);
		baseDir = mkdtempSync(join(tmpdir(), 'custody-component-test-'));
		envMgr = await import('#src/core/utility/environment/environmentManager');

		// serverUtilities installs server.registerOperation; wrap it BEFORE loading the Pro
		// modules so every Pro registration from here on is recorded.
		serverUtilities = await import('#src/core/server/serverHelpers/serverUtilities');
		({ server } = await import('#src/core/server/Server'));
		registeredOperations = [];
		originalRegisterOperation = server.registerOperation;
		server.registerOperation = (definition) => {
			registeredOperations.push(definition);
			return originalRegisterOperation(definition);
		};

		keysModule = await import('#src/core/security/keys');
		core = await import('#src/core/resources/secretDecryptor');
		envelope = await import('#src/core/utility/secretEnvelope');
		envFile = await import('#src/core/utility/envFile');
		manageThreads = await import('#src/core/server/threads/manageThreads');
		await import('#src/security/keyService'); // registers get_key (idempotent if already loaded)
		custodyModule = await import('#src/security/keyCustody');
		fileModule = await import('#src/security/fileKeyCustody');
		injectedModule = await import('#src/security/injectedKeyCustody');
		// resolve get_key through the real operation map (keyService may have been imported by an
		// earlier test file, before the recorder was installed)
		getKeyExecute = serverUtilities.getOperationFunction({ operation: 'get_key' }).operation_function;
	});

	// after all imports: loading Server/manageThreads re-initializes install props from the boot
	// props file, which would override an earlier setHdbBasePath and point keysDir at the real
	// local hdb root
	beforeEach(() => {
		envMgr.setHdbBasePath(baseDir);
	});

	after(() => {
		if (originalRegisterOperation) server.registerOperation = originalRegisterOperation;
		rmSync(baseDir, { recursive: true, force: true });
	});

	afterEach(() => {
		core.clearSecretCustody();
		core.clearSecretDecryptor();
		custodyModule.resetKeyCustodyForTests();
		delete process.env[injectedModule.SECRETS_KEY_FD_ENV];
		delete process.env[injectedModule.SECRETS_KEY_B64_ENV];
		rmSync(join(baseDir, 'keys'), { recursive: true, force: true });
		// the key store is process-global — clear any custody entries a test registered
		const privateKeys = keysModule.getPrivateKeys();
		for (const name of privateKeys.keys()) {
			if (fileModule.isCustodyKeyName(name)) privateKeys.delete(name);
		}
	});

	it('activates the injected tier: scrubs env, registers custody + decryptor, flushes deferred env values, registers the workerData provider', async () => {
		const pem = makePem();
		process.env[injectedModule.SECRETS_KEY_B64_ENV] = Buffer.from(pem).toString('base64');

		// an encrypted env value loaded before custody came up (queued by core loadEnv)
		const kid = fileModule.kidOfPrivateKeyPem(pem);
		const publicPem = fileModule.publicPemOf(pem);
		const deferred = envFile.ENV_ENCRYPTED_PREFIX + envelope.encryptEnvelope('deferred-plain', publicPem, kid);
		delete process.env.CUSTODY_TEST_DEFERRED;
		core.deferEncryptedEnvValue({
			key: 'CUSTODY_TEST_DEFERRED',
			rawValue: deferred,
			sourcePath: '/apps/x/.env',
			override: false,
		});

		custodyModule.startOnMainThread();

		assert.equal(process.env[injectedModule.SECRETS_KEY_B64_ENV], undefined); // scrubbed
		assert.equal(core.getDeferredEncryptedEnvValues().length, 0);
		const custody = core.getSecretCustody();
		assert.notEqual(custody, undefined);
		assert.equal(custody.getPublicKey().fingerprint, kid);
		// registerSecretCustody installed the decryptor slot (loadEnv path) too
		const inline = envFile.ENV_ENCRYPTED_PREFIX + envelope.encryptEnvelope('inline-plain', publicPem, kid);
		assert.equal(core.getSecretDecryptor()(inline), 'inline-plain');
		// ...and registration flushed the deferred queue into process.env
		assert.equal(process.env.CUSTODY_TEST_DEFERRED, 'deferred-plain');
		assert.equal(core.getDeferredEncryptedEnvValues().length, 0);
		delete process.env.CUSTODY_TEST_DEFERRED;

		// nothing persisted, nothing in the key store for the injected tier
		assert.equal(fileModule.hasFileKeys(), false);
		const { getPrivateKeys } = await import('#src/core/security/keys');
		assert.equal(getPrivateKeys().get(fileModule.ACTIVE_CUSTODY_KEY_NAME), undefined);
		// probe: the custody workerData provider is registered — a second registration collides
		assert.throws(
			() => manageThreads.registerWorkerDataProvider(custodyModule.CUSTODY_WORKER_DATA_KEY, () => undefined),
			/already in use/
		);
	});

	it('refuses to activate when both injected material and an on-disk key are present', () => {
		const filePem = makePem();
		const kid = fileModule.kidOfPrivateKeyPem(filePem);
		mkdirSync(join(baseDir, 'keys'), { recursive: true });
		writeFileSync(join(baseDir, 'keys', fileModule.privateKeyFileNameFor(kid)), filePem, { mode: 0o600 });
		process.env[injectedModule.SECRETS_KEY_B64_ENV] = Buffer.from(makePem()).toString('base64');

		custodyModule.startOnMainThread();

		assert.equal(core.getSecretCustody(), undefined);
		assert.equal(core.getSecretDecryptor(), undefined);
		assert.equal(process.env[injectedModule.SECRETS_KEY_B64_ENV], undefined); // still scrubbed
		// the disabled marker provider is registered for workers
		assert.throws(
			() => manageThreads.registerWorkerDataProvider(custodyModule.CUSTODY_WORKER_DATA_KEY, () => undefined),
			/already in use/
		);
		// the refusal latches in-process: single-thread mode runs start() in the same process,
		// which must NOT fall through to the on-disk key the selection just refused
		custodyModule.start();
		assert.equal(core.getSecretCustody(), undefined);
	});

	it('clone bootstrap: never self-generates while gated; registers the cloned key on activation', async () => {
		const custodyState = await import('#src/security/custodyState');
		custodyState.setCloneBootstrapInProgress(true);

		custodyModule.startOnMainThread();
		assert.equal(core.getSecretCustody(), undefined); // dormant, not a clone-local key
		assert.equal(fileModule.hasFileKeys(), false); // and nothing was generated onto disk

		// the leader's key arrives (as cloneEnvSecretsKeys persists it), the gate lifts, and
		// cloneNode registers custody from disk
		const pem = makePem();
		const kid = fileModule.kidOfPrivateKeyPem(pem);
		mkdirSync(join(baseDir, 'keys'), { recursive: true });
		writeFileSync(join(baseDir, 'keys', fileModule.privateKeyFileNameFor(kid)), pem, { mode: 0o600 });
		custodyState.setCloneBootstrapInProgress(false);
		assert.equal(custodyModule.activateFileCustodyFromDisk(), true);
		assert.equal(core.getSecretCustody().getPublicKey().fingerprint, kid);
		const { getPrivateKeys } = await import('#src/core/security/keys');
		assert.equal(getPrivateKeys().get(fileModule.ACTIVE_CUSTODY_KEY_NAME), pem);
	});

	it("clone over an existing install: the cloned key becomes active here, and the install's own key still decrypts", async () => {
		custodyModule.startOnMainThread();
		assert.equal(custodyModule.custodySource(), 'file');
		const ownKid = core.getSecretCustody().getPublicKey().fingerprint;
		const ownPublicPem = core.getSecretCustody().getPublicKey().publicKey;
		// an install key dated ahead of the clone, as a restored keys directory or a clock step leaves it
		const ownPath = join(baseDir, 'keys', fileModule.privateKeyFileNameFor(ownKid));
		const ahead = new Date(Date.now() + 3_600_000);
		utimesSync(ownPath, ahead, ahead);

		const pem = makePem();
		const kid = fileModule.persistActiveKeyFile(pem);
		assert.deepEqual(
			readdirSync(join(baseDir, 'keys')).filter((file) => file.endsWith('.pending')),
			[]
		);

		assert.equal(custodyModule.activateFileCustodyFromDisk(), true);
		assert.equal(core.getSecretCustody().getPublicKey().fingerprint, kid);
		const { getPrivateKeys } = await import('#src/core/security/keys');
		assert.equal(getPrivateKeys().get(fileModule.ACTIVE_CUSTODY_KEY_NAME), pem);
		const underOwnKey = envFile.ENV_ENCRYPTED_PREFIX + envelope.encryptEnvelope('own-plain', ownPublicPem, ownKid);
		assert.equal(core.getSecretDecryptor()(underOwnKey), 'own-plain');
	});

	it('an injected key is reported, and a key file on disk never replaces it', () => {
		assert.equal(custodyModule.custodySource(), undefined);
		const injectedPem = makePem();
		process.env[injectedModule.SECRETS_KEY_B64_ENV] = Buffer.from(injectedPem).toString('base64');
		custodyModule.startOnMainThread();
		assert.equal(custodyModule.custodySource(), 'injected');

		fileModule.persistActiveKeyFile(makePem());
		assert.equal(custodyModule.activateFileCustodyFromDisk(), false);
		assert.equal(
			core.getSecretCustody().getPublicKey().fingerprint,
			fileModule.kidOfPrivateKeyPem(injectedPem),
			'the injected key is still the one in use'
		);
	});

	it('refuses to persist a public key as the cluster key, and leaves nothing behind', () => {
		mkdirSync(join(baseDir, 'keys'), { recursive: true });
		assert.throws(() => fileModule.persistActiveKeyFile(fileModule.publicPemOf(makePem())));
		assert.deepEqual(readdirSync(join(baseDir, 'keys')), []);
	});

	it('refuses to persist a private key that is not RSA, and leaves nothing behind', () => {
		mkdirSync(join(baseDir, 'keys'), { recursive: true });
		const ecPem = generateKeyPairSync('ec', {
			namedCurve: 'P-256',
			publicKeyEncoding: { type: 'spki', format: 'pem' },
			privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
		}).privateKey;
		assert.throws(() => fileModule.persistActiveKeyFile(ecPem), /RSA private key/);
		assert.deepEqual(readdirSync(join(baseDir, 'keys')), []);
	});

	it('does not replace a different key that already holds the file name', () => {
		const held = makePem();
		const incoming = makePem();
		mkdirSync(join(baseDir, 'keys'), { recursive: true });
		const heldPath = join(baseDir, 'keys', fileModule.privateKeyFileNameFor(fileModule.kidOfPrivateKeyPem(incoming)));
		writeFileSync(heldPath, held, { mode: 0o600 });
		assert.throws(() => fileModule.persistActiveKeyFile(incoming), /holds a different key/);
		assert.equal(readFileSync(heldPath, 'utf8'), held);
	});

	it('stops when the file name cannot be read, and replaces a file that is not a key', () => {
		const incoming = makePem();
		const name = fileModule.privateKeyFileNameFor(fileModule.kidOfPrivateKeyPem(incoming));
		mkdirSync(join(baseDir, 'keys', name), { recursive: true });
		assert.throws(() => fileModule.persistActiveKeyFile(incoming), /EISDIR/);
		rmSync(join(baseDir, 'keys', name), { recursive: true });

		writeFileSync(join(baseDir, 'keys', name), 'a key file cut short', { mode: 0o600 });
		fileModule.persistActiveKeyFile(incoming);
		assert.equal(readFileSync(join(baseDir, 'keys', name), 'utf8'), incoming);
	});

	it('does not activate when the key the disk makes active is not the expected one', () => {
		const kid = fileModule.persistActiveKeyFile(makePem());
		assert.equal(custodyModule.activateFileCustodyFromDisk(fileModule.kidOfPrivateKeyPem(makePem())), false);
		assert.equal(core.getSecretCustody(), undefined);
		assert.equal(custodyModule.activateFileCustodyFromDisk(kid), true);
		assert.equal(core.getSecretCustody().getPublicKey().fingerprint, kid);
	});

	it('a refused selection is reported as disabled, and a key file does not enable it', () => {
		custodyModule.startOnMainThread({ provider: 'vault' });
		assert.equal(custodyModule.custodySource(), 'disabled');
		fileModule.persistActiveKeyFile(makePem());
		assert.equal(custodyModule.activateFileCustodyFromDisk(), false);
		assert.equal(core.getSecretCustody(), undefined);
	});

	it('aborts instead of regenerating when key files exist but cannot be read', () => {
		mkdirSync(join(baseDir, 'keys'), { recursive: true });
		// unreadable by mode (non-root) and invalid as a PEM (root CI) — both count as unreadable
		writeFileSync(join(baseDir, 'keys', 'envSecrets.deadbeef.private.pem'), 'not a key', { mode: 0o000 });
		assert.throws(() => fileModule.ensureFileKeys(), /refusing to generate/);
	});

	it('survives malformed injected material on the main thread: custody disabled, not crashed', () => {
		process.env[injectedModule.SECRETS_KEY_B64_ENV] = Buffer.from('not a private key at all').toString('base64');
		custodyModule.startOnMainThread(); // must not throw
		assert.equal(core.getSecretCustody(), undefined);
		assert.equal(core.getSecretDecryptor(), undefined);
		assert.equal(process.env[injectedModule.SECRETS_KEY_B64_ENV], undefined); // still scrubbed
		// and the disabled state latched (start() in the same process stays dormant)
		custodyModule.start();
		assert.equal(core.getSecretCustody(), undefined);
	});

	it('survives malformed fd-injected material on the worker path: custody disabled, not crashed', async () => {
		const { openSync } = await import('node:fs');
		const garbagePath = join(baseDir, 'garbage.pem');
		writeFileSync(garbagePath, 'garbage bytes, not a PEM');
		const fd = openSync(garbagePath, 'r');
		process.env[injectedModule.SECRETS_KEY_FD_ENV] = String(fd);
		custodyModule.start(); // must not throw
		assert.equal(core.getSecretCustody(), undefined);
		assert.equal(process.env[injectedModule.SECRETS_KEY_FD_ENV], undefined);
	});

	it('explicit provider config resolves the ambiguity', () => {
		const filePem = makePem();
		const kid = fileModule.kidOfPrivateKeyPem(filePem);
		mkdirSync(join(baseDir, 'keys'), { recursive: true });
		writeFileSync(join(baseDir, 'keys', fileModule.privateKeyFileNameFor(kid)), filePem, { mode: 0o600 });
		process.env[injectedModule.SECRETS_KEY_B64_ENV] = Buffer.from(makePem()).toString('base64');

		custodyModule.startOnMainThread({ provider: 'file' });

		assert.equal(core.getSecretCustody().getPublicKey().fingerprint, kid); // the FILE key won
		assert.equal(process.env[injectedModule.SECRETS_KEY_B64_ENV], undefined);
	});

	it('stays dormant with no key material anywhere (worker start path)', () => {
		custodyModule.start();
		assert.equal(core.getSecretCustody(), undefined);
		assert.equal(core.getSecretDecryptor(), undefined);
		// loadEnv defer behavior is intact: entries queue instead of being applied
		core.deferEncryptedEnvValue({
			key: 'CUSTODY_TEST_X',
			rawValue: 'enc:v1:x',
			sourcePath: '/x/.env',
			override: false,
		});
		assert.equal(core.getDeferredEncryptedEnvValues().length, 1);
		assert.equal(process.env.CUSTODY_TEST_X, undefined);
	});

	it('worker start loads the file tier from disk and populates the key store', async () => {
		const filePem = makePem();
		const kid = fileModule.kidOfPrivateKeyPem(filePem);
		mkdirSync(join(baseDir, 'keys'), { recursive: true });
		writeFileSync(join(baseDir, 'keys', fileModule.privateKeyFileNameFor(kid)), filePem, { mode: 0o600 });

		custodyModule.start();

		assert.equal(core.getSecretCustody().getPublicKey().fingerprint, kid);
		const { getPrivateKeys } = await import('#src/core/security/keys');
		assert.equal(getPrivateKeys().get(fileModule.ACTIVE_CUSTODY_KEY_NAME), filePem);
		assert.equal(getPrivateKeys().get(fileModule.privateKeyFileNameFor(kid)), filePem);
	});

	describe('get_key custody-name gate', () => {
		let getPrivateKeys;
		let runWithOperationAuthorizationBypass;
		let SHARDING_CERTIFICATE_PRINCIPAL;
		const custodyRequest = (extra) => ({ operation: 'get_key', name: fileModule.ACTIVE_CUSTODY_KEY_NAME, ...extra });
		const certificateNode = () => ({ name: 'node-a', [SHARDING_CERTIFICATE_PRINCIPAL]: 'node-a' });
		const assertRefused = (promise) =>
			assert.rejects(promise, (error) => {
				assert.match(error.message, /node-identity/);
				assert.equal(error.statusCode, 403);
				return true;
			});

		before(async () => {
			({ getPrivateKeys } = await import('#src/core/security/keys'));
			({ runWithOperationAuthorizationBypass } =
				await import('#src/core/server/serverHelpers/operationAuthorizationState'));
			({ SHARDING_CERTIFICATE_PRINCIPAL } = await import('#src/replication/shardingBootstrapRpc'));
		});
		beforeEach(() => {
			getPrivateKeys().set(fileModule.ACTIVE_CUSTODY_KEY_NAME, 'CUSTODY-PEM');
			getPrivateKeys().set('unrelated.key', 'UNRELATED-PEM');
		});
		afterEach(() => {
			getPrivateKeys().delete(fileModule.ACTIVE_CUSTODY_KEY_NAME);
			getPrivateKeys().delete('unrelated.key');
		});

		it('serves a certificate-admitted node through the dispatch the replication server uses', async () => {
			assert.notEqual(getKeyExecute, undefined);
			// server.operation(body, { user }, false) is replicationConnection's OPERATION_REQUEST dispatch
			const reply = await serverUtilities.operation(custodyRequest(), { user: certificateNode() }, false);
			assert.equal(reply.message, 'CUSTODY-PEM');
		});

		it('refuses a body bypass_auth or bypassAuth, which no dispatch reads', async () => {
			for (const spoof of [{ bypass_auth: true }, { bypassAuth: true }]) {
				await assertRefused(getKeyExecute(custodyRequest(spoof)));
				await assertRefused(getKeyExecute(custodyRequest({ ...spoof, hdb_user: certificateNode() })));
				await assertRefused(
					serverUtilities.operation(
						custodyRequest(spoof),
						{ user: { role: { permission: { super_user: true } } } },
						true
					)
				);
			}
		});

		it('refuses a bypassed dispatch from a node that was not admitted by certificate', async () => {
			// what the replication server passes for a node it matched by IP address
			for (const hdb_user of [{ name: 'node-a', replicates: true }, undefined]) {
				await assertRefused(
					runWithOperationAuthorizationBypass(true, () => getKeyExecute(custodyRequest({ hdb_user })))
				);
			}
			// a principal string in the body is not the symbol the replication server sets
			await assertRefused(
				runWithOperationAuthorizationBypass(true, () =>
					getKeyExecute(custodyRequest({ hdb_user: { name: 'node-a', shardingCertificatePrincipal: 'node-a' } }))
				)
			);
			// a certificate for one node does not admit a principal claiming another name
			await assertRefused(
				runWithOperationAuthorizationBypass(true, () =>
					getKeyExecute(custodyRequest({ hdb_user: { name: 'node-b', [SHARDING_CERTIFICATE_PRINCIPAL]: 'node-a' } }))
				)
			);
		});

		it('refuses a certificate-admitted node whose dispatch enforces authorization', async () => {
			await assertRefused(getKeyExecute(custodyRequest({ hdb_user: certificateNode() })));
			await assertRefused(
				runWithOperationAuthorizationBypass(false, () => getKeyExecute(custodyRequest({ hdb_user: certificateNode() })))
			);
		});

		it('leaves non-custody keys as they were', async () => {
			assert.equal(await getKeyExecute({ name: 'unrelated.key' }), 'UNRELATED-PEM');
		});
	});

	it('never registers get_secrets_public_key (core owns that operation)', async () => {
		const coreSecretOperations = await import('#src/core/components/secretOperations');
		const beforeHandler = serverUtilities.getOperationFunction({
			operation: 'get_secrets_public_key',
		}).operation_function;
		assert.equal(beforeHandler, coreSecretOperations.getSecretsPublicKey); // core's own handler

		// exercise both entry points, then verify nothing Pro registered overwrote it
		// (server.registerOperation is a silent Map.set)
		process.env[injectedModule.SECRETS_KEY_B64_ENV] = Buffer.from(makePem()).toString('base64');
		custodyModule.startOnMainThread();
		custodyModule.resetKeyCustodyForTests();
		custodyModule.start();
		const names = registeredOperations.map((definition) => definition.name);
		assert.equal(names.includes('get_secrets_public_key'), false);
		const afterHandler = serverUtilities.getOperationFunction({
			operation: 'get_secrets_public_key',
		}).operation_function;
		assert.equal(afterHandler, coreSecretOperations.getSecretsPublicKey);
	});
});
