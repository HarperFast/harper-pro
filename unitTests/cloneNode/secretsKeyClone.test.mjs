import assert from 'node:assert';
import { secretsKeyRefusal } from '#src/cloneNode/secretsKeyClone';

const answer = (message, statusCode) => Object.assign(new Error(message), statusCode && { statusCode });

describe('secretsKeyRefusal', () => {
	it('reads a leader without a file-tier key as having none', () => {
		assert.strictEqual(secretsKeyRefusal(answer('ClientError: Key not found', 400)), 'absent');
		assert.strictEqual(secretsKeyRefusal(answer('Key not found', 400)), 'absent');
	});

	it('reads the node-identity refusal as a refusal, from a current leader and an earlier one', () => {
		const refusal = 'This key is restricted to node-identity requests';
		assert.strictEqual(secretsKeyRefusal(answer(`ClientError: ${refusal}`, 403)), 'restricted');
		assert.strictEqual(secretsKeyRefusal(answer(`ClientError: ${refusal}`, 400)), 'restricted');
	});

	for (const failure of [
		answer('ClientError: Key not found', 503),
		answer('This key is restricted to node-identity requests', 502),
		answer('Key not found', 404),
		answer('ClientError: Key not found', 403),
		answer('Key not found'),
		answer('This key is restricted to node-identity requests'),
		answer('Key not found', 429),
		answer('Connection closed Key not found 1011'),
		answer('TLS client key not found'),
		answer('Leader request failed: 400 Bad Request: Key not found'),
		answer('get_key to the leader did not answer within 120000ms'),
		answer('connect ECONNREFUSED 127.0.0.1:9933'),
		Object.assign(new Error('ENOSPC: no space left on device, write'), { code: 'ENOSPC' }),
		undefined,
	]) {
		it(`reads "${failure?.message}"${failure?.statusCode ? ` (${failure.statusCode})` : ''} as a failed transfer`, () => {
			assert.strictEqual(secretsKeyRefusal(failure), undefined);
		});
	}
});
