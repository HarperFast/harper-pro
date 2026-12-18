/**
 * Why a leader served no secrets key, when its answer is a refusal and not a failed transfer:
 * `absent` from a leader with no file-tier key, `restricted` from one that serves the key only to a
 * peer it verified by certificate (an older leader refuses every peer). Anything else is a
 * transfer that must be retried, since a node that starts without the cluster's key generates
 * its own.
 */
export function secretsKeyRefusal(error: unknown): 'absent' | 'restricted' | undefined {
	const text = String((error as Error)?.message ?? error);
	if (/Key not found/i.test(text)) return 'absent';
	if (/restricted to node-identity requests/i.test(text)) return 'restricted';
	return undefined;
}
