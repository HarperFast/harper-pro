import { THREAD_TYPES } from '../core/utility/hdbTerms.ts';

type RestartResult = { declined?: boolean; workersKeptOnOldCode?: number; replacementsNotStarted?: number } | undefined;

/**
 * Replaces the workers that serve requests or replication. Job workers start per job and are left
 * running. Resolves to why the node cannot be called ready, or undefined once every replacement
 * has started.
 */
export async function refreshServingWorkers(
	restartWorkers: (types: string[]) => Promise<RestartResult>
): Promise<string | undefined> {
	let result: RestartResult;
	try {
		result = await restartWorkers([THREAD_TYPES.HTTP, THREAD_TYPES.REPLICATION]);
	} catch (error) {
		return `the restart failed: ${error}`;
	}
	// Only a thread that hands the restart to the main thread gets no report back.
	if (!result) return 'the restart reported no result';
	if (result.declined) return 'the process is shutting down';
	if (result.workersKeptOnOldCode) return `${result.workersKeptOnOldCode} worker(s) were not replaced`;
	if (result.replacementsNotStarted) return `${result.replacementsNotStarted} replacement worker(s) did not start`;
	return undefined;
}
