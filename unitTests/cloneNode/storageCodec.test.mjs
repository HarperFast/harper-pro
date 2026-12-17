import assert from 'node:assert';
import { flattenConfig } from '#src/core/config/configUtils';
import { toRocksCompression } from '#src/core/resources/databases';
import { composeClonedConfigArgs } from '#src/cloneNode/clonedConfig';
import {
	CloneCodecRefusedError,
	codecEnvToStage,
	codecMismatchMessage,
	compressionSettings,
	configuredRocksCodec,
	setsSetting,
	withClonedCompression,
	withoutInstalledCompression,
} from '#src/cloneNode/storageCodec';

const nothingRead = () => false;
const compressionOf = (args) =>
	Object.fromEntries(
		Object.entries(args).filter(([param, value]) => param.startsWith('storage_') && typeof value !== 'object')
	);
/** What cloneNode composes: this node's layers are flat, as `flattenConfig` leaves its config file. */
function cloned(leaderStorage, { template = {}, local = {}, cli = {}, ownElsewhere = false, usesRocks = true } = {}) {
	const leader = { rootPath: '/leader', storage: leaderStorage };
	const configArgs = composeClonedConfigArgs(leader, local, {}, cli);
	return withClonedCompression(configArgs, flattenConfig(leader), [template, local, cli], { ownElsewhere, usesRocks });
}
const enabledCodec = toRocksCompression(true);

describe('clone storage codec', () => {
	describe('withClonedCompression', () => {
		it("takes the leader's storage.compression, enabled or not", () => {
			assert.deepStrictEqual(compressionOf(cloned({ compression: false })), { storage_compression: false });
			assert.deepStrictEqual(compressionOf(cloned({ compression: true })), { storage_compression: true });
		});

		it('writes a leader without storage.compression as disabled, as that leader runs it', () => {
			for (const leaderStorage of [{}, { compression: null }, undefined]) {
				assert.deepStrictEqual(compressionOf(cloned(leaderStorage)), { storage_compression: false });
			}
		});

		it("takes the leader's object-form setting and explicit codec as a whole", () => {
			const leaderStorage = { compression: { threshold: 1000 }, rocks: { compression: 'none' } };
			assert.deepStrictEqual(compressionOf(cloned(leaderStorage)), {
				storage_compression_threshold: 1000,
				storage_rocks_compression: 'none',
			});
		});

		it("keeps this node's own config file over the leader, including an explicit false", () => {
			const local = flattenConfig({ storage: { compression: false } });
			const args = cloned({ compression: true, rocks: { compression: 'none' } }, { local });
			assert.deepStrictEqual(compressionOf(args), { storage_compression: false });
		});

		it("takes the leader's value when this node's config file holds null", () => {
			const local = flattenConfig({ storage: { compression: null } });
			assert.deepStrictEqual(compressionOf(cloned({ compression: true }, { local })), { storage_compression: true });
		});

		it('takes none of the leader settings when this node sets either one', () => {
			const leaderStorage = { compression: false, rocks: { compression: 'none' } };
			const cli = { storage_rocks_compression: 'lz4' };
			assert.deepStrictEqual(compressionOf(cloned(leaderStorage, { cli })), { storage_rocks_compression: 'lz4' });
			assert.deepStrictEqual(compressionOf(cloned(leaderStorage, { ownElsewhere: true })), {});
		});

		it("applies this node's layers in order, each setting whole", () => {
			const template = flattenConfig({ storage: { compression: { threshold: 1000 } } });
			const cli = { storage_compression: false };
			assert.deepStrictEqual(compressionOf(cloned({ compression: true }, { template, cli })), {
				storage_compression: false,
			});
			assert.deepStrictEqual(compressionOf(cloned({ compression: false }, { template })), {
				storage_compression_threshold: 1000,
			});
		});

		it('refuses a leader codec this build cannot open, unless the clone does not use RocksDB', () => {
			for (const compression of ['no-such-codec', ['none'], 7]) {
				assert.throws(
					() => cloned({ rocks: { compression } }),
					(error) => error instanceof CloneCodecRefusedError && /set storage.rocks.compression/.test(error.message)
				);
			}
			assert.throws(
				() => cloned({ rocks: { compression: ['none'] } }),
				(error) => !error.message.includes('[')
			);
			const lmdb = cloned({ rocks: { compression: 'no-such-codec' } }, { usesRocks: false });
			assert.strictEqual(lmdb.storage_rocks_compression, 'no-such-codec');
			const own = cloned({ rocks: { compression: 'no-such-codec' } }, { cli: { storage_compression: true } });
			assert.deepStrictEqual(compressionOf(own), { storage_compression: true });
		});
	});

	describe('setsSetting', () => {
		it('counts either form of storage.compression and treats null as unset', () => {
			const objectForm = flattenConfig({ storage: { compression: { threshold: 1000 } } });
			assert.strictEqual(setsSetting(objectForm, 'storage_compression'), true);
			assert.strictEqual(setsSetting({ storage_compression: false }, 'storage_compression'), true);
			assert.strictEqual(setsSetting(flattenConfig({ storage: { compression: null } }), 'storage_compression'), false);
			assert.strictEqual(setsSetting(objectForm, 'storage_rocks_compression'), false);
			assert.strictEqual(setsSetting({ storage_rocks_compression: null }, 'storage_rocks_compression'), false);
			assert.strictEqual(setsSetting({ storage_rocks_compression: 'none' }, 'storage_rocks_compression'), true);
		});
	});

	describe('withoutInstalledCompression', () => {
		const installedFile = flattenConfig({ storage: { compression: true, rocks: { compression: 'lz4' } } });
		const installed = compressionSettings(installedFile);

		it('drops the settings install wrote, so a retried clone takes the leader settings', () => {
			const local = withoutInstalledCompression(installedFile, installed);
			assert.deepStrictEqual(compressionOf(local), {});
			assert.deepStrictEqual(compressionOf(cloned({ compression: false }, { local })), { storage_compression: false });
		});

		it('keeps a setting changed since install, or one install did not record', () => {
			const edited = { ...installedFile, storage_compression: false };
			assert.deepStrictEqual(compressionOf(withoutInstalledCompression(edited, installed)), {
				storage_compression: false,
			});
			const rocksOnly = { storage_rocks_compression: 'lz4' };
			assert.deepStrictEqual(compressionOf(withoutInstalledCompression(installedFile, rocksOnly)), {
				storage_compression: true,
			});
			assert.strictEqual(withoutInstalledCompression(installedFile, undefined), installedFile);
		});

		it('drops an object-form setting whole', () => {
			const objectFile = flattenConfig({ storage: { compression: { threshold: 1000 } } });
			const local = withoutInstalledCompression(objectFile, compressionSettings(objectFile));
			assert.strictEqual(setsSetting(local, 'storage_compression'), false);
		});
	});

	describe('codecEnvToStage', () => {
		it('stages the settings the clone writes', () => {
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: false }), nothingRead), {
				STORAGE_COMPRESSION: 'false',
			});
			assert.deepStrictEqual(codecEnvToStage(cloned({}), nothingRead), { STORAGE_COMPRESSION: 'false' });
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: { threshold: 1000 } }), nothingRead), {
				STORAGE_COMPRESSION: 'true',
			});
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: '' }), nothingRead), {
				STORAGE_COMPRESSION: 'false',
			});
		});

		it('stages an explicit storage.rocks.compression as core reads it', () => {
			const staged = codecEnvToStage(cloned({ compression: true, rocks: { compression: ' NONE ' } }), nothingRead);
			assert.deepStrictEqual(staged, { STORAGE_COMPRESSION: 'true', STORAGE_ROCKS_COMPRESSION: 'none' });
		});

		it('leaves a setting to a layer install() reads itself', () => {
			const readsCompression = (param) => param === 'storage_compression';
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: false }), readsCompression), {});
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: false }, { ownElsewhere: true }), nothingRead), {});
		});
	});

	describe('configuredRocksCodec', () => {
		it('resolves storage.compression through core: disabled is none, enabled is the build codec', () => {
			assert.strictEqual(configuredRocksCodec(false, null, toRocksCompression), 'none');
			assert.strictEqual(configuredRocksCodec(undefined, undefined, toRocksCompression), 'none');
			assert.strictEqual(configuredRocksCodec(true, null, toRocksCompression), enabledCodec);
			assert.strictEqual(configuredRocksCodec({ threshold: 1000 }, '', toRocksCompression), enabledCodec);
		});

		it('lets an explicit storage.rocks.compression decide, normalized', () => {
			assert.strictEqual(configuredRocksCodec(false, ' NONE ', toRocksCompression), 'none');
			assert.strictEqual(configuredRocksCodec(false, 'lz4', toRocksCompression), 'lz4');
		});
	});

	it('names both codecs in the mismatch message, and a process restart', () => {
		const message = codecMismatchMessage('lz4', 'none');
		assert.match(message, /opened its databases with RocksDB compression 'lz4', but its configuration names 'none'/);
		assert.match(message, /Restart the Harper process/);
	});
});

describe('composeClonedConfigArgs', () => {
	it("layers this node's file over the leader and CLI/env over both", () => {
		const args = composeClonedConfigArgs(
			{ rootPath: '/leader', storage: { compression: true }, threads: { count: 8 }, logging: { level: 'warn' } },
			{ threads_count: 2, logging_level: 'debug' },
			{ rootpath: '/clone' },
			{ logging_level: 'trace' }
		);
		assert.strictEqual(args.rootpath, '/clone');
		assert.strictEqual(args.storage_compression, true);
		assert.strictEqual(args.threads_count, 2);
		assert.strictEqual(args.logging_level, 'trace');
	});

	it("does not copy the leader's excluded or component-local settings", () => {
		const args = composeClonedConfigArgs(
			{ rootPath: '/leader', storage: { path: '/leader/db' }, myApp: { package: '/leader/hdb/components/myApp' } },
			{},
			{ rootpath: '/clone' },
			{}
		);
		assert.strictEqual(args.rootpath, '/clone');
		assert.strictEqual(args.storage_path, undefined);
		assert.strictEqual(args.myapp_package, undefined);
	});
});
