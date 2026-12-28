export const SHARDING_BOOTSTRAP_OPERATION = '_sharding_bootstrap';
export const SHARDING_CERTIFICATE_PRINCIPAL = Symbol('shardingCertificatePrincipal');

let handler: ((request: any, member: string) => Promise<object>) | undefined;

export function setShardingBootstrapHandler(next: typeof handler): void {
	handler = next;
}

/**
 * The node name a replication connection's principal was admitted under by its verified certificate, or
 * undefined for one admitted any other way (by IP address, or by credentials). Symbol-keyed, so no
 * request body or cross-thread copy can carry it.
 */
export function certificatePrincipalOf(principal: any): string | undefined {
	const member = principal?.[SHARDING_CERTIFICATE_PRINCIPAL];
	return typeof member === 'string' && member && principal.name === member ? member : undefined;
}

export async function receiveShardingBootstrap(request: any, principal: any): Promise<object> {
	const member = certificatePrincipalOf(principal);
	if (!member || request?.from !== member)
		throw new Error('Sharding bootstrap requires this member’s authenticated node certificate');
	if (!handler) throw new Error('Sharding bootstrap is not initialized on this node');
	return handler(request, member);
}
