import { supportedCompression } from '@harperfast/rocksdb-js';
import { CONFIG_PARAMS } from '../core/utility/hdbTerms.ts';

const COMPRESSION = CONFIG_PARAMS.STORAGE_COMPRESSION;
const ROCKS_COMPRESSION = CONFIG_PARAMS.STORAGE_ROCKS_COMPRESSION;

/** Once Harper is running it ends the clone attempt, so the next start runs setup again; before install it exits. */
export class CloneCodecRefusedError extends Error {}

const isCompressionParam = (param: string) => param === COMPRESSION || param.startsWith(COMPRESSION + '_');
const isSet = (value: unknown) => value !== undefined && value !== null;
const setsCompression = (layer: Record<string, any>) =>
	Object.keys(layer).some((param) => isCompressionParam(param) && isSet(layer[param]));

export function setsSetting(layer: Record<string, any>, param: string): boolean {
	return param === ROCKS_COMPRESSION
		? explicitRocksCodec(layer[ROCKS_COMPRESSION]) !== undefined
		: setsCompression(layer);
}

const setsAny = (layer: Record<string, any>) => setsCompression(layer) || setsSetting(layer, ROCKS_COMPRESSION);

export function compressionArgs(layer: Record<string, any>): Record<string, any> {
	return Object.fromEntries(
		Object.entries(layer).filter(([param]) => isCompressionParam(param) || param === ROCKS_COMPRESSION)
	);
}

export function namesOnlyLmdb(...engines: unknown[]): boolean {
	const named = engines.filter(Boolean);
	return named.length > 0 && named.every((engine) => engine === 'lmdb');
}

function compressionLeaves(layer: Record<string, any>): Record<string, any> {
	const leaves: Record<string, any> = {};
	for (const [param, value] of Object.entries(layer)) {
		const isNonArrayObject = typeof value === 'object' && !Array.isArray(value);
		if (isCompressionParam(param) && isSet(value) && !isNonArrayObject) leaves[param] = value;
	}
	const objectForm = layer[COMPRESSION];
	if (typeof objectForm === 'object' && objectForm !== null && !Array.isArray(objectForm)) {
		// A CLI or environment value arrives as a parsed object, not as the leaves flattenConfig makes
		for (const [option, value] of Object.entries(objectForm)) {
			const param = `${COMPRESSION}_${option.toLowerCase()}`;
			if (isSet(value) && typeof value !== 'object' && !Object.hasOwn(leaves, param)) leaves[param] = value;
		}
		// Core reads an object-form setting as enabled, whatever its options
		if (Object.keys(leaves).length === 0) leaves[COMPRESSION] = true;
	}
	return leaves;
}

function compressionSettings(layer: Record<string, any>): Record<string, any> {
	const settings = compressionLeaves(layer);
	if (setsSetting(layer, ROCKS_COMPRESSION)) settings[ROCKS_COMPRESSION] = layer[ROCKS_COMPRESSION];
	return settings;
}

/** Taken before install, which writes over the root's config file, so a retry still has this root's own values. */
export function rootCompressionRecord(rootFile: Record<string, any>): string {
	return JSON.stringify({ v: 1, settings: compressionSettings(rootFile) });
}

export function readRootCompressionRecord(text: string): Record<string, any> {
	const record = JSON.parse(text);
	const settings = record?.settings;
	const valid =
		record?.v === 1 &&
		typeof settings === 'object' &&
		settings !== null &&
		!Array.isArray(settings) &&
		Object.entries(settings).every(
			([param, value]) =>
				(isCompressionParam(param) || param === ROCKS_COMPRESSION) && (value === null || typeof value !== 'object')
		);
	if (!valid) throw new Error('it is not a version 1 record of compression settings');
	return settings;
}

function explicitRocksCodec(value: unknown): string | undefined {
	if (!isSet(value)) return undefined;
	return String(value).trim().toLowerCase() || undefined;
}

/** A config naming a codec this build lacks cannot open its system database, so it must never be written. */
function assertCodecOpens(value: unknown, source: string): void {
	if (!isSet(value)) return;
	const codec = typeof value === 'string' ? explicitRocksCodec(value) : value;
	if (codec === undefined || supportedCompression.includes(codec as string)) return;
	throw new CloneCodecRefusedError(
		`The storage.rocks.compression ${typeof codec === 'string' ? JSON.stringify(codec) : `(a ${typeof codec})`} ` +
			`${source} names ` +
			`is not available in this build of @harperfast/rocksdb-js (supported: ${supportedCompression.join(', ')}); ` +
			'set storage.rocks.compression on this node, in its environment, command line or install template'
	);
}

/**
 * `ownLayers` are flat configs, lowest precedence first, ending with the `HARPER_*_CONFIG` composition core applies over
 * whatever the clone writes; `blankRocksOverride` describes a layer it applies that sets no codec. Without `leaderArgs`,
 * only this node's own settings are known.
 */
export function withClonedCompression(
	configArgs: Record<string, any>,
	leaderArgs: Record<string, any> | undefined,
	ownLayers: Record<string, any>[],
	{ usesRocks, blankRocksOverride = false }: { usesRocks: boolean; blankRocksOverride?: boolean }
): Record<string, any> {
	const result: Record<string, any> = {};
	for (const [param, value] of Object.entries(configArgs)) {
		if (!isCompressionParam(param) && param !== ROCKS_COMPRESSION) result[param] = value;
	}
	const ownSettings = ownLayers.some(setsAny);
	if (ownSettings) {
		for (const layer of ownLayers) {
			if (setsCompression(layer)) {
				for (const param of Object.keys(result)) if (isCompressionParam(param)) delete result[param];
				Object.assign(result, compressionLeaves(layer));
			}
			if (setsSetting(layer, ROCKS_COMPRESSION)) result[ROCKS_COMPRESSION] = layer[ROCKS_COMPRESSION];
		}
	} else if (leaderArgs) {
		Object.assign(result, compressionLeaves(leaderArgs));
		if (setsSetting(leaderArgs, ROCKS_COMPRESSION)) result[ROCKS_COMPRESSION] = leaderArgs[ROCKS_COMPRESSION];
		if (!setsCompression(leaderArgs)) result[COMPRESSION] = false;
	} else return result;
	const source = ownSettings || !leaderArgs ? 'this node' : 'the leader';
	if (usesRocks) assertCodecOpens(result[ROCKS_COMPRESSION], source);
	if (blankRocksOverride && setsSetting(result, ROCKS_COMPRESSION)) {
		throw new CloneCodecRefusedError(
			`This node sets a blank storage.rocks.compression in its command line, environment or HARPER_*_CONFIG, which ` +
				`would replace the ${JSON.stringify(explicitRocksCodec(result[ROCKS_COMPRESSION]))} ${source} names; ` +
				'remove it, or set the codec this node should use'
		);
	}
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

export function codecEnvToStage(
	clonedArgs: Record<string, any>,
	installerReads: (param: string) => boolean
): Record<string, string> {
	const staged: Record<string, string> = {};
	if (!installerReads(COMPRESSION)) {
		const objectForm = Object.entries(compressionLeaves(clonedArgs)).filter(([param]) => param !== COMPRESSION);
		const enabled = compressionEnabled(clonedArgs);
		if (objectForm.length) {
			const options = objectForm.map(([param, value]) => [param.slice(COMPRESSION.length + 1), value]);
			staged[COMPRESSION.toUpperCase()] = JSON.stringify(Object.fromEntries(options));
		} else if (enabled !== undefined) staged[COMPRESSION.toUpperCase()] = String(enabled);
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
