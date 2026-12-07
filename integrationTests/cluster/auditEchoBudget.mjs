export const ECHO_LIMIT = 3;

export function auditEchoViolations(report, tolerance) {
	if (!Array.isArray(report)) throw new Error(`Malformed audit echo report: ${JSON.stringify(report)}`);
	const violations = [];
	for (const longest of report) {
		if (typeof longest?.table !== 'string' || !Number.isInteger(longest.count) || longest.count <= ECHO_LIMIT)
			throw new Error(`Malformed audit echo report: ${JSON.stringify(report)}`);
		const tolerated =
			tolerance !== undefined && tolerance.table === longest.table && tolerance.logNames.includes(longest.logName);
		if (longest.count > (tolerated ? tolerance.limit : ECHO_LIMIT)) violations.push(longest);
	}
	return violations;
}
