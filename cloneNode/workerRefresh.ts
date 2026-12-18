import { THREAD_TYPES } from '../core/utility/hdbTerms.ts';

type RestartResult = { declined?: boolean; workersKeptOnOldCode?: number; replacementsNotStarted?: number } | undefined;

/**
 * Replaces every worker that serves requests or replication, and runs the main thread's load cycle,
 * so none of them keeps what it booted with during a clone: the install's JWT keys, no custody key,
 * and a `process.env` materialized before `hdb_secret` replicated. Job workers start per job and are
 * left running.
 *
 * Resolves to why the node cannot be called ready, or undefined once every replacement is serving.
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
	if (result?.declined) return 'the process is shutting down';
	if (result?.workersKeptOnOldCode) return `${result.workersKeptOnOldCode} worker(s) were not replaced`;
	if (result?.replacementsNotStarted) return `${result.replacementsNotStarted} replacement worker(s) did not start`;
	return undefined;
}
