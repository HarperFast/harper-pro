import assert from 'node:assert';
import { ECHO_LIMIT, auditEchoViolations } from '../../integrationTests/cluster/auditEchoBudget.mjs';

const retired = '127.0.0.13';
const tolerance = { table: 'hdb_nodes', logNames: [retired], limit: 50 };
const entry = (table, logName, count) => ({
	table,
	logName,
	key: `${logName} 1796665158429.3596 127.0.0.11 patch`,
	count,
});
const report = (...repeated) => ({ repeated, total: repeated.length });

describe('auditEchoViolations', () => {
	it('passes a report with no repeated entries, with or without a tolerance', () => {
		assert.deepStrictEqual(auditEchoViolations(report()), []);
		assert.deepStrictEqual(auditEchoViolations(report(), tolerance), []);
	});

	it('holds every entry to the echo limit without a tolerance', () => {
		const over = entry('hdb_nodes', retired, ECHO_LIMIT + 1);
		assert.deepStrictEqual(auditEchoViolations(report(over)), [over]);
	});

	it("lets the tolerated table's entries in a named log reach the tolerance's limit, and no further", () => {
		assert.deepStrictEqual(auditEchoViolations(report(entry('hdb_nodes', retired, 10)), tolerance), []);
		assert.deepStrictEqual(auditEchoViolations(report(entry('hdb_nodes', retired, 50)), tolerance), []);
		const loop = entry('hdb_nodes', retired, 51);
		assert.deepStrictEqual(auditEchoViolations(report(loop), tolerance), [loop]);
	});

	it('keeps the echo limit for the same log in another table, and for another log in the same table', () => {
		const dataTable = entry('Rows', retired, ECHO_LIMIT + 1);
		const liveOrigin = entry('hdb_nodes', '127.0.0.12', ECHO_LIMIT + 1);
		assert.deepStrictEqual(auditEchoViolations(report(dataTable, liveOrigin), tolerance), [dataTable, liveOrigin]);
	});

	it('reports an entry over the echo limit even when a tolerated entry outranks it', () => {
		const strict = entry('Rows', '127.0.0.12', ECHO_LIMIT + 1);
		assert.deepStrictEqual(auditEchoViolations(report(entry('hdb_nodes', retired, 10), strict), tolerance), [strict]);
	});

	it('fails a report cut at the cap', () => {
		assert.deepStrictEqual(auditEchoViolations({ repeated: [entry('hdb_nodes', retired, 10)], total: 3 }, tolerance), [
			{ unreported: 2 },
		]);
	});

	it('throws on a malformed report rather than passing it', () => {
		for (const malformed of [
			undefined,
			{},
			{ longest: { count: 10 } },
			{ repeated: [], total: '0' },
			{ repeated: [entry('Rows', retired, 4)], total: 0 },
			report({ table: 'Rows', logName: retired }),
			report(entry('Rows', retired, 4.5)),
		])
			assert.throws(() => auditEchoViolations(malformed, tolerance), /Malformed audit echo/);
	});
});
