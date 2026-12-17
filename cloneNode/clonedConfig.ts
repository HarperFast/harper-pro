import { flattenConfig } from '../core/config/configUtils.ts';
import { CONFIG_TO_EXCLUDE_FROM_CLONE } from './configExclusions.ts';

/**
 * The flat config a clone writes: `nodeArgs`, then the leader's settings this node's own config file does not set, then
 * that file, then CLI arguments and environment variables. A leader object other than an array is skipped, since its
 * leaves arrive flattened, as is a component package or port inside the leader's components directory.
 */
export function composeClonedConfigArgs(
	leaderConfig: Record<string, any>,
	localConfig: Record<string, any>,
	nodeArgs: Record<string, any>,
	cliArgs: Record<string, any>
): Record<string, any> {
	const configData: Record<string, any> = { ...nodeArgs };
	const flattenedLeaderConfig: Record<string, any> = flattenConfig(leaderConfig);
	for (const [param, value] of Object.entries(flattenedLeaderConfig)) {
		const isNonArrayObject = value !== null && typeof value === 'object' && !Array.isArray(value);
		if (isNonArrayObject || CONFIG_TO_EXCLUDE_FROM_CLONE[param]) continue;
		if ((param.includes('_package') || param.includes('_port')) && value?.includes?.('hdb/components')) continue;
		if (!localConfig[param]) configData[param] = value;
	}
	for (const [param, value] of Object.entries(localConfig)) {
		const isNonArrayObject = param !== 'databases' && typeof value === 'object' && !Array.isArray(value);
		if (isNonArrayObject) continue;
		configData[param] = value;
	}
	return Object.assign(configData, cliArgs);
}
