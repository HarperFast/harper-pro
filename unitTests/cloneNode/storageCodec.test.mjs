import assert from 'node:assert';
import { toRocksCompression } from '#src/core/resources/databases';
import { composeClonedConfigArgs } from '#src/cloneNode/clonedConfig';
import {
	assertSupportedRocksCodec,
	codecEnvToStage,
	codecMismatchMessage,
	configuredRocksCodec,
} from '#src/cloneNode/storageCodec';

const nothingRead = () => false;
const cloned = (leaderStorage, localConfig = {}, cliArgs = {}) =>
	composeClonedConfigArgs({ rootPath: '/leader', storage: leaderStorage }, localConfig, {}, cliArgs);
const enabledCodec = toRocksCompression(true);

describe('clone storage codec', () => {
	describe('codecEnvToStage', () => {
		it("stages the leader's storage.compression, enabled or not", () => {
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: false }), nothingRead), {
				STORAGE_COMPRESSION: 'false',
			});
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: true }), nothingRead), {
				STORAGE_COMPRESSION: 'true',
			});
		});

		it('reads a null or empty storage.compression as disabled, as the written config does', () => {
			for (const compression of [null, '']) {
				assert.deepStrictEqual(codecEnvToStage(cloned({ compression }), nothingRead), {
					STORAGE_COMPRESSION: 'false',
				});
			}
		});

		it('reads an object-form storage.compression as enabled', () => {
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: { threshold: 1000 } }), nothingRead), {
				STORAGE_COMPRESSION: 'true',
			});
		});

		it("stages nothing for a setting the leader's config does not carry", () => {
			assert.deepStrictEqual(codecEnvToStage(cloned({}), nothingRead), {});
		});

		it("stages this node's own config file over the leader, including an explicit false", () => {
			const local = { storage_compression: false };
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: true }, local), nothingRead), {
				STORAGE_COMPRESSION: 'false',
			});
		});

		it("takes the leader's value when this node's config file holds null", () => {
			const local = { storage_compression: null };
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: false }, local), nothingRead), {
				STORAGE_COMPRESSION: 'false',
			});
		});

		it('leaves a setting to a layer install() reads itself', () => {
			const readsCompression = (param) => param === 'storage_compression';
			assert.deepStrictEqual(codecEnvToStage(cloned({ compression: false }), readsCompression), {});
		});

		it('stages an explicit storage.rocks.compression as core reads it', () => {
			const staged = codecEnvToStage(cloned({ compression: true, rocks: { compression: ' NONE ' } }), nothingRead);
			assert.deepStrictEqual(staged, { STORAGE_COMPRESSION: 'true', STORAGE_ROCKS_COMPRESSION: 'none' });
			const unset = codecEnvToStage(cloned({ compression: true, rocks: { compression: null } }), nothingRead);
			assert.deepStrictEqual(unset, { STORAGE_COMPRESSION: 'true' });
		});

		it('refuses a storage.rocks.compression this build cannot open', () => {
			assert.throws(
				() => codecEnvToStage(cloned({ rocks: { compression: 'no-such-codec' } }), nothingRead),
				/storage.rocks.compression "no-such-codec" is not available in this build/
			);
		});
	});

	describe('assertSupportedRocksCodec', () => {
		it('accepts an unset or supported codec and refuses an unknown one', () => {
			for (const value of [undefined, null, '', '  ', 'none', ' NONE ']) assertSupportedRocksCodec(value);
			assert.throws(() => assertSupportedRocksCodec('no-such-codec'), /no-such-codec/);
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

	it('names both codecs in the mismatch message', () => {
		const message = codecMismatchMessage('lz4', 'none');
		assert.match(message, /opened its databases with RocksDB compression 'lz4', but its configuration names 'none'/);
		assert.match(message, /Restart Harper/);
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
