const REFUSALS = new Map<string, { refusal: 'absent' | 'restricted'; statuses: number[] }>([
	['Key not found', { refusal: 'absent', statuses: [400] }],
	// 400 from a leader whose answers carried no status: the requester gives a `ClientError` its default
	['This key is restricted to node-identity requests', { refusal: 'restricted', statuses: [403, 400] }],
]);

/**
 * Why a leader served no secrets key to a certificate clone, when its answer is a refusal and not a
 * failed transfer: `absent` from a leader with no file-tier key, `restricted` from one that predates
 * serving the key to a certificate-verified peer. Anything else must be retried, since a node that
 * starts without the cluster's key generates its own. Only the leader's own two replies count, whole
 * and under the status the leader gives them: another error that quotes one is not the leader's answer.
 */
export function secretsKeyRefusal(error: unknown): 'absent' | 'restricted' | undefined {
	const reply = REFUSALS.get(String((error as Error)?.message ?? error).replace(/^\w*Error: /, ''));
	return reply?.statuses.includes((error as { statusCode?: number })?.statusCode as number) ? reply.refusal : undefined;
}
