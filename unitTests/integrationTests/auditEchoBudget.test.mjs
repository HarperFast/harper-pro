import assert from 'node:assert';
import { ECHO_LIMIT, auditEchoViolations } from '../../integrationTests/cluster/auditEchoBudget.mjs';

const retired = '127.0.0.13';
const tolerance = { table: 'hdb_nodes', logNames: [retired], limit: 50 };
const longest = (table, logName, count) => ({
	table,
	logName,
	key: `${logName} 1796665158429.3596 127.0.0.11 patch`,
	count,
	entriesOver: 1,
});

describe('auditEchoViolations', () => {
	it('passes an empty report, with or without a tolerance', () => {
		assert.deepStrictEqual(auditEchoViolations([]), []);
		assert.deepStrictEqual(auditEchoViolations([], tolerance), []);
	});

	it('holds every log to the echo limit without a tolerance', () => {
		const over = longest('hdb_nodes', retired, ECHO_LIMIT + 1);
		assert.deepStrictEqual(auditEchoViolations([over]), [over]);
	});

	it("lets the tolerated table's entries in a named log reach the tolerance's limit, and no further", () => {
		assert.deepStrictEqual(auditEchoViolations([longest('hdb_nodes', retired, 10)], tolerance), []);
		assert.deepStrictEqual(auditEchoViolations([longest('hdb_nodes', retired, 50)], tolerance), []);
		const loop = longest('hdb_nodes', retired, 51);
		assert.deepStrictEqual(auditEchoViolations([loop], tolerance), [loop]);
	});

	it('keeps the echo limit for the same log in another table, and for another log in the same table', () => {
		const dataTable = longest('Rows', retired, ECHO_LIMIT + 1);
		const liveOrigin = longest('hdb_nodes', '127.0.0.12', ECHO_LIMIT + 1);
		assert.deepStrictEqual(auditEchoViolations([dataTable, liveOrigin], tolerance), [dataTable, liveOrigin]);
	});

	it('reports a log over the echo limit beside a tolerated log with more copies', () => {
		const strict = longest('Rows', '127.0.0.12', ECHO_LIMIT + 1);
		assert.deepStrictEqual(auditEchoViolations([longest('hdb_nodes', retired, 10), strict], tolerance), [strict]);
	});

	it('throws on a malformed report rather than passing it', () => {
		for (const malformed of [
			undefined,
			null,
			{},
			{ count: 10, key: 'x', table: 'hdb_nodes' },
			[{ count: ECHO_LIMIT + 1 }],
			[{ table: 'Rows', logName: retired }],
			[longest('Rows', retired, ECHO_LIMIT)],
			[longest('Rows', retired, 0)],
			[longest('Rows', retired, 4.5)],
		]) {
			assert.throws(() => auditEchoViolations(malformed), /Malformed audit echo/);
			assert.throws(() => auditEchoViolations(malformed, tolerance), /Malformed audit echo/);
		}
	});
});
