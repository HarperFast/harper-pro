import Joi from 'joi';
import { validateBySchema } from '../core/validation/validationWrapper.js';
import { ClientError } from '../core/utility/errors/hdbError.js';
import { getPrivateKeys } from '../core/security/keys.js';
import { getJWTRSAKeys } from '../core/security/tokenAuthentication.ts';
import { server } from '../core/server/Server.ts';
import { isOperationAuthorizationBypassed } from '../core/server/serverHelpers/operationAuthorizationState.ts';
import { certificatePrincipalOf } from '../replication/shardingBootstrapRpc.ts';
import { isCustodyKeyName } from './fileKeyCustody.ts';

type JwtKeyField = 'privateKey' | 'publicKey' | 'passphrase';

const jwtKeyMap: Record<string, JwtKeyField> = {
	'.jwtPrivate': 'privateKey',
	'.jwtPublic': 'publicKey',
	'.jwtPass': 'passphrase',
};

interface KeyResolverRequest {
	name: string;
	hdb_user?: unknown;
}

interface JWTRSAKeys {
	publicKey: string;
	privateKey: string;
	passphrase: string;
}

/**
 * Resolves a cryptographic key by name for use in replication or resource contexts.
 *
 * Supports JWT RSA keys (`.jwtPrivate`, `.jwtPublic`, `.jwtPass`) and arbitrary
 * private keys managed by the key store.
 *
 * @param req - The request object.
 * @param req.name - The name of the key to retrieve.
 * @returns The resolved key material as a string.
 */
async function keyResolver(req: KeyResolverRequest): Promise<string> {
	const validation = validateBySchema(
		req,
		Joi.object({
			name: Joi.string().required(),
		})
	);
	if (validation) throw new ClientError(validation.message);

	const { name } = req;

	// Handle JWT keys
	const jwtField: JwtKeyField = jwtKeyMap[name];
	if (jwtField) {
		const jwt: JWTRSAKeys = await getJWTRSAKeys();
		return jwt[jwtField];
	}

	// Handle private keys
	const privateKeys = getPrivateKeys();
	const privateKey = privateKeys.get(name);
	if (privateKey) {
		// Cluster secret-custody keys are served only to a peer node admitted by its verified
		// certificate — otherwise one super-user API call could exfiltrate the cluster's secrets
		// key (#166). Both halves are dispatch state no request body can supply: the replication
		// server runs a node's operation authorization-bypassed, and it does that for a node
		// admitted by IP address alone too, which is why the certificate principal is required as
		// well. Credential/token-auth cloning therefore cannot fetch these.
		if (isCustodyKeyName(name) && !(isOperationAuthorizationBypassed() && certificatePrincipalOf(req.hdb_user))) {
			throw new ClientError('This key is restricted to node-identity requests', 403);
		}
		return privateKey;
	}

	throw new ClientError('Key not found');
}

server.registerOperation?.({
	name: 'get_key',
	execute: keyResolver,
	httpMethod: 'GET',
	parametersSchema: [{ name: 'hostname', in: 'path', schema: { type: 'string' } }],
});
