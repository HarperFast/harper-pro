import { supportedCompression } from '@harperfast/rocksdb-js';
import { CONFIG_PARAMS } from '../core/utility/hdbTerms.ts';

const COMPRESSION = CONFIG_PARAMS.STORAGE_COMPRESSION;
const ROCKS_COMPRESSION = CONFIG_PARAMS.STORAGE_ROCKS_COMPRESSION;

/** `storage.rocks.compression` as core's `readRocksCompressionConfig` reads it: trimmed, lower-cased, blank as unset. */
export function explicitRocksCodec(value: unknown): string | undefined {
	if (value === undefined || value === null) return undefined;
	return String(value).trim().toLowerCase() || undefined;
}

/** A config naming a codec this build lacks cannot open its system database, so it must never be written. */
export function assertSupportedRocksCodec(value: unknown): void {
	const codec = explicitRocksCodec(value);
	if (codec && !supportedCompression.includes(codec)) {
		throw new Error(
			`The cloned storage.rocks.compression "${codec}" is not available in this build of @harperfast/rocksdb-js (supported: ${supportedCompression.join(', ')}); set storage.rocks.compression on this node`
		);
	}
}

/** Whether a flat config enables `storage.compression`, as the value the config file ends up holding; undefined when unset. */
function compressionEnabled(configArgs: Record<string, any>): boolean | undefined {
	if (Object.hasOwn(configArgs, COMPRESSION)) {
		const value = configArgs[COMPRESSION];
		if (typeof value !== 'string') return Boolean(value);
		const word = value.trim().toLowerCase();
		return word !== '' && word !== 'false';
	}
	// only the leaves of an object-form setting ({ dictionary, threshold }) are copied, and that form is enabled
	if (Object.keys(configArgs).some((param) => param.startsWith(COMPRESSION + '_'))) return true;
	return undefined;
}

/**
 * The environment that has `install()` open the first database under the codec settings `clonedArgs` will write to
 * this node's config. A setting a layer `install()` reads itself sets is left to that layer.
 */
export function codecEnvToStage(
	clonedArgs: Record<string, any>,
	installerReads: (param: string) => boolean
): Record<string, string> {
	const staged: Record<string, string> = {};
	if (!installerReads(COMPRESSION)) {
		const enabled = compressionEnabled(clonedArgs);
		if (enabled !== undefined) staged[COMPRESSION.toUpperCase()] = String(enabled);
	}
	if (!installerReads(ROCKS_COMPRESSION)) {
		assertSupportedRocksCodec(clonedArgs[ROCKS_COMPRESSION]);
		const codec = explicitRocksCodec(clonedArgs[ROCKS_COMPRESSION]);
		if (codec) staged[ROCKS_COMPRESSION.toUpperCase()] = codec;
	}
	return staged;
}

/**
 * The codec a config with these settings opens RocksDB under, resolved as core's `readDatabaseCodec` does. Takes core's
 * `toRocksCompression` so this module does not load core's database layer.
 */
export function configuredRocksCodec(
	compression: unknown,
	rocksCompression: unknown,
	toRocksCompression: (compression: unknown) => unknown
): unknown {
	return explicitRocksCodec(rocksCompression) ?? toRocksCompression(Boolean(compression));
}

export function codecMismatchMessage(running: unknown, configured: unknown): string {
	return (
		`This node opened its databases with RocksDB compression '${running ?? 'default'}', but its configuration names ` +
		`'${configured ?? 'default'}'. Restart Harper to continue the clone under '${configured ?? 'default'}'; files ` +
		`already written keep '${running ?? 'default'}'. To write every file under it, set storage.compression on this ` +
		'node before its first start.'
	);
}
