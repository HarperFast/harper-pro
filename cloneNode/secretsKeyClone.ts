const REFUSALS = new Map<string, 'absent' | 'restricted'>([
	['Key not found', 'absent'],
	['This key is restricted to node-identity requests', 'restricted'],
]);

/**
 * Why a leader served no secrets key to a certificate clone, when its answer is a refusal and not a
 * failed transfer: `absent` from a leader with no file-tier key, `restricted` from one that predates
 * serving the key to a certificate-verified peer. Anything else must be retried, since a node that
 * starts without the cluster's key generates its own. Only the leader's own two replies count, whole,
 * under a client-error status or none: another error that quotes one is not the leader's answer.
 */
export function secretsKeyRefusal(error: unknown): 'absent' | 'restricted' | undefined {
	const status = (error as { statusCode?: number })?.statusCode;
	if (status !== undefined && status !== 400 && status !== 403) return undefined;
	return REFUSALS.get(String((error as Error)?.message ?? error).replace(/^\w*Error: /, ''));
}
