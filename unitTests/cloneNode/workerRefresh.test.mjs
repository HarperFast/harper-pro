/**
 * A clone publishes Available only after the workers that booted during it have been replaced, since
 * those hold the install's JWT keys, no custody key, and a `process.env` materialized before the
 * secrets replicated. `refreshServingWorkers` decides whether that replacement can be relied on.
 */
import assert from 'node:assert';
import { refreshServingWorkers } from '#src/cloneNode/workerRefresh';
import { THREAD_TYPES } from '#src/core/utility/hdbTerms';

describe('refreshServingWorkers', () => {
	it('restarts the request and replication workers, and no job worker', async () => {
		const restarted = [];
		const failure = await refreshServingWorkers(async (types) => {
			restarted.push(types);
			return { workersKeptOnOldCode: 0, replacementsNotStarted: 0 };
		});
		assert.strictEqual(failure, undefined);
		assert.deepStrictEqual(restarted, [[THREAD_TYPES.HTTP, THREAD_TYPES.REPLICATION]]);
		assert.strictEqual(restarted[0].includes(THREAD_TYPES.JOB), false);
	});

	it('accepts a restart that reports nothing, as one handed to another thread does', async () => {
		assert.strictEqual(await refreshServingWorkers(async () => undefined), undefined);
	});

	for (const [result, reason] of [
		[{ declined: true }, /shutting down/],
		[{ workersKeptOnOldCode: 2, replacementsNotStarted: 0 }, /2 worker\(s\) were not replaced/],
		[{ workersKeptOnOldCode: 0, replacementsNotStarted: 1 }, /1 replacement worker\(s\) did not start/],
	]) {
		it(`reports ${JSON.stringify(result)} as not ready`, async () => {
			assert.match(await refreshServingWorkers(async () => result), reason);
		});
	}

	it('reports a restart that throws instead of rejecting', async () => {
		const failure = await refreshServingWorkers(async () => {
			throw new Error('component load failed');
		});
		assert.match(failure, /the restart failed: .*component load failed/);
	});
});
