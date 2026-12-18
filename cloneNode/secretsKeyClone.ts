const REFUSALS = new Map<string, 'absent' | 'restricted'>([
	['Key not found', 'absent'],
	['This key is restricted to node-identity requests', 'restricted'],
]);

/**
 * Why a leader served no secrets key, when its answer is a refusal and not a failed transfer:
 * `absent` from a leader with no file-tier key, `restricted` from one that serves the key only to a
 * peer it verified by certificate (an older leader refuses every peer). Anything else must be
 * retried, since a node that starts without the cluster's key generates its own. Only the leader's
 * own two replies count, whole, under a client-error status or none: another error that quotes one
 * is not the leader's answer.
 */
export function secretsKeyRefusal(error: unknown): 'absent' | 'restricted' | undefined {
	const text = String((error as Error)?.message ?? error);
	const overHTTP = /^Leader request failed: (\d{3}) [^:]*: (.*)$/s.exec(text);
	const status = (error as { statusCode?: number })?.statusCode ?? (overHTTP ? Number(overHTTP[1]) : undefined);
	if (status !== undefined && status !== 400 && status !== 403) return undefined;
	return REFUSALS.get((overHTTP ? overHTTP[2] : text).replace(/^\w*Error: /, ''));
}
