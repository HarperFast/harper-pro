import assert from 'node:assert';
import { flattenConfig } from '#src/core/config/configUtils';
import { toRocksCompression } from '#src/core/resources/databases';
import { composeClonedConfigArgs } from '#src/cloneNode/clonedConfig';
import {
	CloneCodecRefusedError,
	codecEnvToStage,
	codecMismatchMessage,
	configuredRocksCodec,
	compressionArgs,
	namesOnlyLmdb,
	readRootCompressionRecord,
	rootCompressionRecord,
	setsSetting,
	withClonedCompression,
} from '#src/cloneNode/storageCodec';

const nothingRead = () => false;
const compressionOf = (args) =>
	Object.fromEntries(
		Object.entries(args).filter(
			([param, value]) => param.startsWith('storage_') && (value === null || typeof value !== 'object')
		)
	);
function cloned(leaderStorage, { template = {}, local = {}, cli = {}, composed = {}, usesRocks = true } = {}) {
	const leader = { rootPath: '/leader', storage: leaderStorage };
	const configArgs = composeClonedConfigArgs(leader, local, {}, cli);
	return withClonedCompression(configArgs, flattenConfig(leader), [template, local, cli, composed], { usesRocks });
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

		it('reads a blank storage.rocks.compression as unset, as core does', () => {
			const cli = { storage_rocks_compression: '' };
			assert.deepStrictEqual(compressionOf(cloned({ compression: false }, { cli })), { storage_compression: false });
		});

		it('takes none of the leader settings when this node sets either one', () => {
			const leaderStorage = { compression: false, rocks: { compression: 'none' } };
			const cli = { storage_rocks_compression: 'lz4' };
			assert.deepStrictEqual(compressionOf(cloned(leaderStorage, { cli })), { storage_rocks_compression: 'lz4' });
			const composed = flattenConfig({ storage: { compression: true } });
			assert.deepStrictEqual(compressionOf(cloned(leaderStorage, { composed })), { storage_compression: true });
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

		it('reads an object-form setting with no options as enabled, and takes one parsed from the CLI', () => {
			for (const compression of [{}, { threshold: null }]) {
				const local = flattenConfig({ storage: { compression } });
				assert.deepStrictEqual(compressionOf(cloned({ compression: false }, { local })), { storage_compression: true });
			}
			const cli = { storage_compression: { threshold: 2000 } };
			assert.deepStrictEqual(compressionOf(cloned({ compression: false }, { cli })), {
				storage_compression_threshold: 2000,
			});
		});

		it("ranks a top layer over this node's other layers, and checks its codec", () => {
			const cli = { storage_compression: true };
			const composed = flattenConfig({ storage: { compression: false } });
			assert.deepStrictEqual(compressionOf(cloned({ compression: true }, { cli, composed })), {
				storage_compression: false,
			});
			assert.throws(
				() => cloned({}, { composed: { storage_rocks_compression: 'no-such-codec' } }),
				(error) => error instanceof CloneCodecRefusedError && /this node names/.test(error.message)
			);
		});

		it('refuses a codec this node names itself when this build cannot open it', () => {
			assert.throws(
				() => cloned({ compression: false }, { cli: { storage_rocks_compression: 'no-such-codec' } }),
				(error) => error instanceof CloneCodecRefusedError && /"no-such-codec" this node names/.test(error.message)
			);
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
			assert.strictEqual(setsSetting({ storage_rocks_compression: '  ' }, 'storage_rocks_compression'), false);
			assert.strictEqual(setsSetting({ storage_rocks_compression: 'none' }, 'storage_rocks_compression'), true);
		});
	});

	describe('root compression record', () => {
		it("keeps the root file's own values, typed, and reads them back", () => {
			const rootFile = flattenConfig({
				rootPath: '/r',
				storage: { compression: { threshold: 1000 }, rocks: { compression: 'none' } },
			});
			const recorded = readRootCompressionRecord(rootCompressionRecord(rootFile));
			assert.deepStrictEqual(recorded, { storage_compression_threshold: 1000, storage_rocks_compression: 'none' });
			assert.deepStrictEqual(readRootCompressionRecord(rootCompressionRecord(flattenConfig({ rootPath: '/r' }))), {});
		});

		it('lets a retry keep the values the root file had before install over the leader', () => {
			const leader = flattenConfig({ storage: { compression: true } });
			const installed = flattenConfig({ storage: { compression: true } });
			const recorded = readRootCompressionRecord(
				rootCompressionRecord(flattenConfig({ storage: { compression: false } }))
			);
			const options = { usesRocks: true };
			assert.deepStrictEqual(compressionOf(withClonedCompression(installed, leader, [{}, recorded, {}], options)), {
				storage_compression: false,
			});
		});

		it('refuses a record it cannot trust', () => {
			for (const text of ['{"v":2,"settings":{}}', '{"v":1,"settings":[]}', '{"v":1,"settings":{"other":1}}']) {
				assert.throws(() => readRootCompressionRecord(text), /not a version 1 record/);
			}
			assert.throws(() => readRootCompressionRecord('{'), SyntaxError);
		});
	});

	describe('without the leader', () => {
		it("stages only this node's own settings", () => {
			const options = { usesRocks: true };
			assert.deepStrictEqual(compressionOf(withClonedCompression({}, undefined, [{}, {}, {}], options)), {});
			const own = withClonedCompression({}, undefined, [{}, { storage_compression: false }, {}], options);
			assert.deepStrictEqual(codecEnvToStage(own, nothingRead), { STORAGE_COMPRESSION: 'false' });
		});
	});

	describe('a blank storage.rocks.compression override', () => {
		const options = { usesRocks: true, blankRocksOverride: true };
		it("refuses when it would replace the leader's explicit codec", () => {
			const leader = flattenConfig({ storage: { compression: true, rocks: { compression: 'none' } } });
			assert.throws(
				() => withClonedCompression({}, leader, [{}, {}, {}], options),
				(error) =>
					error instanceof CloneCodecRefusedError && /blank storage.rocks.compression.*"none"/.test(error.message)
			);
		});

		it("refuses when it would replace this node's own lower-layer codec", () => {
			const template = flattenConfig({ storage: { rocks: { compression: 'none' } } });
			assert.throws(
				() => withClonedCompression({}, undefined, [template, {}, {}], options),
				(error) => error instanceof CloneCodecRefusedError && /"none" this node names/.test(error.message)
			);
		});

		it('is harmless when the leader names no codec', () => {
			const leader = flattenConfig({ storage: { compression: false } });
			assert.deepStrictEqual(compressionOf(withClonedCompression({}, leader, [{}, {}, {}], options)), {
				storage_compression: false,
			});
		});
	});

	it('picks the compression settings out of a flat config', () => {
		const args = {
			storage_compression: '{"threshold":1}',
			storage_rocks_compression: '',
			storage_path: '/p',
			threads: 2,
		};
		assert.deepStrictEqual(compressionArgs(args), {
			storage_compression: '{"threshold":1}',
			storage_rocks_compression: '',
		});
	});

	describe('namesOnlyLmdb', () => {
		it('needs every engine that is set to name LMDB, and at least one set', () => {
			assert.strictEqual(namesOnlyLmdb(undefined, ''), false);
			assert.strictEqual(namesOnlyLmdb(undefined, 'lmdb'), true);
			assert.strictEqual(namesOnlyLmdb('lmdb', undefined, 'lmdb'), true);
			assert.strictEqual(namesOnlyLmdb('lmdb', 'rocksdb'), false);
		});
	});

	describe('codecEnvToStage', () => {
		it('stages the settings the clone writes', () => {
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: false }), nothingRead), {
				STORAGE_COMPRESSION: 'false',
			});
			assert.deepStrictEqual(codecEnvToStage(cloned({}), nothingRead), { STORAGE_COMPRESSION: 'false' });
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: { threshold: 1000 } }), nothingRead), {
				STORAGE_COMPRESSION: '{"threshold":1000}',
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
			const composed = { storage_rocks_compression: 'none' };
			const readsRocks = (param) => param === 'storage_rocks_compression';
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: true }, { composed }), readsRocks), {});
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
