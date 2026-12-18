import assert from 'node:assert';
import { secretsKeyRefusal } from '#src/cloneNode/secretsKeyClone';

describe('secretsKeyRefusal', () => {
	it('reads a leader without a file-tier key as having none, over either transport', () => {
		assert.strictEqual(secretsKeyRefusal(new Error('ClientError: Key not found')), 'absent');
		assert.strictEqual(secretsKeyRefusal(new Error('Leader request failed: 400 Bad Request: Key not found')), 'absent');
	});

	it('reads the node-identity refusal as a refusal, over either transport', () => {
		const refusal = 'This key is restricted to node-identity requests';
		assert.strictEqual(secretsKeyRefusal(Object.assign(new Error(refusal), { statusCode: 403 })), 'restricted');
		assert.strictEqual(secretsKeyRefusal(new Error(`Leader request failed: 403 Forbidden: ${refusal}`)), 'restricted');
		assert.strictEqual(secretsKeyRefusal(refusal), 'restricted');
	});

	it("does not take a server error that quotes a refusal for the leader's answer", () => {
		assert.strictEqual(
			secretsKeyRefusal(new Error('Leader request failed: 503 Service Unavailable: Key not found')),
			undefined
		);
		const relayed = Object.assign(new Error('This key is restricted to node-identity requests'), { statusCode: 502 });
		assert.strictEqual(secretsKeyRefusal(relayed), undefined);
		assert.strictEqual(secretsKeyRefusal(new Error('Connection closed Key not found 1011')), undefined);
	});

	it("does not take another error that quotes a refusal for the leader's answer", () => {
		for (const failure of [
			new Error('Leader request failed: 401 Unauthorized: API key not found'),
			new Error('Leader request failed: 429 Too Many Requests: Key not found'),
			new Error('Leader request failed: 404 Not Found: route key not found'),
			new Error('TLS client key not found'),
			Object.assign(new Error('Key not found'), { statusCode: 404 }),
		]) {
			assert.strictEqual(secretsKeyRefusal(failure), undefined, failure.message);
		}
	});

	for (const failure of [
		new Error('get_key to the leader did not answer within 120000ms'),
		new Error('connect ECONNREFUSED 127.0.0.1:9933'),
		Object.assign(new Error('ENOSPC: no space left on device, write'), { code: 'ENOSPC' }),
		new Error('Leader request failed: 503 Service Unavailable'),
		undefined,
	]) {
		it(`reads "${failure?.message}" as a failed transfer`, () => {
			assert.strictEqual(secretsKeyRefusal(failure), undefined);
		});
	}
});
