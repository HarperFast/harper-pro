/** A first delivery carrying copies logs one audit entry at most this many times; a re-log loop, thousands. */
export const ECHO_LIMIT = 3;
/** The most repeated entries a node reports, so a real loop cannot turn the report into an oversized response. */
export const ECHO_REPORT_CAP = 200;

/**
 * The repeated audit entries over budget in one node's report (`{ repeated: [{ table, logName, key, count }], total }`,
 * listing entries logged more than ECHO_LIMIT times). An entry a `tolerance` (`{ table, logNames, limit }`) covers may
 * reach `tolerance.limit` instead. A report cut at the cap is itself over budget.
 */
export function auditEchoViolations(report, tolerance) {
	const { repeated, total } = report ?? {};
	if (!Array.isArray(repeated) || !Number.isInteger(total) || total < repeated.length)
		throw new Error(`Malformed audit echo report: ${JSON.stringify(report)}`);
	const violations = [];
	for (const entry of repeated) {
		if (!Number.isInteger(entry?.count) || entry.count < 0)
			throw new Error(`Malformed audit echo entry: ${JSON.stringify(entry)}`);
		const tolerated = tolerance?.table === entry.table && tolerance.logNames.includes(entry.logName);
		if (entry.count > (tolerated ? tolerance.limit : ECHO_LIMIT)) violations.push(entry);
	}
	if (total > repeated.length) violations.push({ unreported: total - repeated.length });
	return violations;
}
