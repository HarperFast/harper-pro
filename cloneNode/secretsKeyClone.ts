/**
 * Why a leader served no secrets key, when its answer is a refusal and not a failed transfer:
 * `absent` from a leader with no file-tier key, `restricted` from one that serves the key only to a
 * peer it verified by certificate (an older leader refuses every peer). Anything else must be
 * retried, since a node that starts without the cluster's key generates its own. A server error
 * or a closed connection that quotes either reason is not the leader's answer.
 */
export function secretsKeyRefusal(error: unknown): 'absent' | 'restricted' | undefined {
	const text = String((error as Error)?.message ?? error);
	const status =
		(error as { statusCode?: number })?.statusCode ?? Number(/^Leader request failed: (\d{3})\b/.exec(text)?.[1]);
	if (status >= 500 || text.startsWith('Connection closed')) return undefined;
	if (/Key not found/i.test(text)) return 'absent';
	if (/restricted to node-identity requests/i.test(text)) return 'restricted';
	return undefined;
}
