import { supportedCompression } from '@harperfast/rocksdb-js';
import { CONFIG_PARAMS } from '../core/utility/hdbTerms.ts';

const COMPRESSION = CONFIG_PARAMS.STORAGE_COMPRESSION;
const ROCKS_COMPRESSION = CONFIG_PARAMS.STORAGE_ROCKS_COMPRESSION;

/** Ends the clone attempt, so the next start runs setup again under the codec the configuration names. */
export class CloneCodecRefusedError extends Error {}

const isCompressionParam = (param: string) => param === COMPRESSION || param.startsWith(COMPRESSION + '_');
const isSet = (value: unknown) => value !== undefined && value !== null;
const setsCompression = (layer: Record<string, any>) =>
	Object.keys(layer).some((param) => isCompressionParam(param) && isSet(layer[param]));

/** Whether a flat config layer sets `storage.compression` (in either form) or `storage.rocks.compression`. */
export function setsSetting(layer: Record<string, any>, param: string): boolean {
	return param === ROCKS_COMPRESSION ? isSet(layer[ROCKS_COMPRESSION]) : setsCompression(layer);
}

function compressionLeaves(layer: Record<string, any>): Record<string, any> {
	const leaves: Record<string, any> = {};
	for (const [param, value] of Object.entries(layer)) {
		const isNonArrayObject = typeof value === 'object' && !Array.isArray(value);
		if (isCompressionParam(param) && isSet(value) && !isNonArrayObject) leaves[param] = value;
	}
	return leaves;
}

export function compressionSettings(layer: Record<string, any>): Record<string, any> {
	const settings = compressionLeaves(layer);
	if (isSet(layer[ROCKS_COMPRESSION])) settings[ROCKS_COMPRESSION] = layer[ROCKS_COMPRESSION];
	return settings;
}

/**
 * `layer` without the settings a clone's own install wrote that are unchanged since: a retried clone reads its config
 * file back, and those values are the installer's, not this node's.
 */
export function withoutInstalledCompression(
	layer: Record<string, any>,
	installed: Record<string, any> | undefined
): Record<string, any> {
	if (!installed) return layer;
	const current = compressionSettings(layer);
	const result = { ...layer };
	const leaves = (settings: Record<string, any>) => Object.keys(settings).filter(isCompressionParam);
	const unchanged =
		leaves(current).length > 0 &&
		leaves(current).length === leaves(installed).length &&
		leaves(current).every((param) => current[param] === installed[param]);
	if (unchanged) for (const param of Object.keys(result)) if (isCompressionParam(param)) delete result[param];
	if (isSet(current[ROCKS_COMPRESSION]) && current[ROCKS_COMPRESSION] === installed[ROCKS_COMPRESSION])
		delete result[ROCKS_COMPRESSION];
	return result;
}

function explicitRocksCodec(value: unknown): string | undefined {
	if (!isSet(value)) return undefined;
	return String(value).trim().toLowerCase() || undefined;
}

/** A config naming a codec this build lacks cannot open its system database, so it must never be written. */
function assertLeaderCodecOpens(value: unknown): void {
	if (!isSet(value)) return;
	const codec = typeof value === 'string' ? explicitRocksCodec(value) : value;
	if (codec === undefined || supportedCompression.includes(codec as string)) return;
	throw new CloneCodecRefusedError(
		`The leader's storage.rocks.compression ${typeof codec === 'string' ? JSON.stringify(codec) : `(a ${typeof codec})`} ` +
			`is not available in this build of @harperfast/rocksdb-js (supported: ${supportedCompression.join(', ')}); ` +
			'set storage.rocks.compression on this node'
	);
}

/**
 * Replaces the compression settings of `configArgs`: this node's own when any of its layers sets either one, else the
 * leader's as a whole. A leader file without `storage.compression` runs it disabled, while the clone's install
 * template enables it, so that absence is written as `false`. `ownLayers` are flat configs, lowest precedence first;
 * `ownElsewhere` is a layer core applies to both the install and the written file itself.
 */
export function withClonedCompression(
	configArgs: Record<string, any>,
	leaderArgs: Record<string, any>,
	ownLayers: Record<string, any>[],
	{ ownElsewhere, usesRocks }: { ownElsewhere: boolean; usesRocks: boolean }
): Record<string, any> {
	const result: Record<string, any> = {};
	for (const [param, value] of Object.entries(configArgs)) {
		if (!isCompressionParam(param) && param !== ROCKS_COMPRESSION) result[param] = value;
	}
	if (ownElsewhere || ownLayers.some((layer) => setsCompression(layer) || isSet(layer[ROCKS_COMPRESSION]))) {
		for (const layer of ownLayers) {
			if (setsCompression(layer)) {
				for (const param of Object.keys(result)) if (isCompressionParam(param)) delete result[param];
				Object.assign(result, compressionLeaves(layer));
			}
			if (isSet(layer[ROCKS_COMPRESSION])) result[ROCKS_COMPRESSION] = layer[ROCKS_COMPRESSION];
		}
		return result;
	}
	if (usesRocks) assertLeaderCodecOpens(leaderArgs[ROCKS_COMPRESSION]);
	Object.assign(result, compressionLeaves(leaderArgs));
	if (isSet(leaderArgs[ROCKS_COMPRESSION])) result[ROCKS_COMPRESSION] = leaderArgs[ROCKS_COMPRESSION];
	if (!setsCompression(leaderArgs)) result[COMPRESSION] = false;
	return result;
}

function compressionEnabled(configArgs: Record<string, any>): boolean | undefined {
	if (Object.hasOwn(configArgs, COMPRESSION)) {
		const value = configArgs[COMPRESSION];
		if (typeof value !== 'string') return Boolean(value);
		const word = value.trim().toLowerCase();
		return word !== '' && word !== 'false';
	}
	if (Object.keys(configArgs).some(isCompressionParam)) return true;
	return undefined;
}

/** The environment that has `install()` open its first database under the settings `clonedArgs` will write. */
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
		const codec = explicitRocksCodec(clonedArgs[ROCKS_COMPRESSION]);
		if (codec) staged[ROCKS_COMPRESSION.toUpperCase()] = codec;
	}
	return staged;
}

/** Resolved as core's `readDatabaseCodec` does; takes its `toRocksCompression` so this module does not load the database layer. */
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
		`'${configured ?? 'default'}'. Restart the Harper process (restarting its threads is not enough) to clone under ` +
		`'${configured ?? 'default'}'; files already written keep '${running ?? 'default'}'. To write every file under ` +
		'it, set storage.compression on this node before its first start.'
	);
}
