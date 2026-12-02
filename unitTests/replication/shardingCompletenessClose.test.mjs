import assert from 'node:assert';
import { EventEmitter } from 'node:events';
import { decode, encode } from 'msgpackr';
import { setHdbBasePath } from '#src/core/utility/environment/environmentManager';
import { table } from '#src/core/resources/databases';
import { buildLocalCapabilities } from '#src/replication/protocolCapabilities';
import {
	databaseSubscriptions,
	replicateOverWS,
	NodeReplicationConnection,
} from '#src/replication/replicationConnection';
import { setReplicator } from '#src/replication/replicator';
import { notifyShardingRecoveryChange } from '#src/replication/shardingRecovery';

const SUBSCRIPTION_REQUEST = 129;
const GET_RECORD = 133;
const GET_RECORD_RESPONSE = 134;
const NODE_NAME = 140;
const COPY_START = 148;
const COPY_COMPLETE = 149;
const DATABASE = 'shardingCompletenessClose';
const PEER = 'completeness-close-peer';
const REFRESH = { code: 1011, reason: 'Sharding completeness changed; refreshing source agreement' };

class Socket extends EventEmitter {
	readyState = 1;
	closes = [];
	sent = [];
	_socket = { bytesRead: 0, bytesWritten: 0, setMaxListeners() {} };
	send(data) {
		if (data[0] > 127) this.sent.push(decode(Buffer.from(data)));
	}
	close(code = 1000, reason = '') {
		this.closes.push({ code, reason });
		if (this.readyState === 3) return;
		this.readyState = 3;
		this.emit('close', code, Buffer.from(reason));
	}
	terminate() {
		this.close(1006);
	}
	ping() {}
	pause() {}
	resume() {}
}

async function until(predicate, description) {
	const deadline = Date.now() + 10_000;
	while (!predicate()) {
		assert.ok(Date.now() < deadline, `${description} timed out`);
		await new Promise((resolve) => setTimeout(resolve, 5));
	}
}

let barrier = 0;
// Frames are handled in order, so the answer to a request for a missing table means every earlier frame is done.
async function processed(socket) {
	const request = `completeness-close-barrier-${barrier++}`;
	socket.emit('message', encode([GET_RECORD, request, 0, 'absent', 'MissingTable']));
	await until(
		() => socket.closes.length || socket.sent.some((frame) => frame[0] === GET_RECORD_RESPONSE && frame[1] === request),
		'the frames before the barrier'
	);
}

describe('closing replication sockets on a sharding-completeness change', function () {
	this.timeout(30_000);
	const sockets = [];
	let Records;

	before(async () => {
		setHdbBasePath(process.env.STORAGE_PATH);
		Records = table({
			database: DATABASE,
			table: 'Records',
			attributes: [{ name: 'id', isPrimaryKey: true }, { name: 'body' }],
			audit: true,
		});
		setReplicator(DATABASE, Records, {});
		await until(() => databaseSubscriptions.get(DATABASE)?.auditStore, 'the database subscription');
	});

	afterEach(() => {
		while (sockets.length) sockets.pop().close();
	});

	async function connect(connection, { changeBeforeIdentified = false } = {}) {
		const socket = new Socket();
		sockets.push(socket);
		if (connection) connection.socket = socket;
		const session = replicateOverWS(
			socket,
			// isSubscriptionConnection stays unset: it posts to the main thread, which a unit test does not run
			connection ? { database: DATABASE, subscription: databaseSubscriptions.get(DATABASE), connection } : {},
			{ name: PEER, replicates: true }
		);
		if (changeBeforeIdentified) notifyShardingRecoveryChange(DATABASE);
		socket.emit('message', encode([NODE_NAME, PEER, DATABASE, [], buildLocalCapabilities(90_000, false, true)]));
		await processed(socket);
		if (!changeBeforeIdentified) assert.deepEqual(socket.closes, [], 'the handshake completes');
		return { socket, session };
	}

	const subscriptionRequest = () =>
		encode([SUBSCRIPTION_REQUEST, [{ name: PEER, startTime: 0, tables: [], replicateByDefault: true }], []]);

	const outbound = (nodeSubscriptions) => {
		const connection = new NodeReplicationConnection(`wss://${PEER}`, undefined, DATABASE, PEER);
		if (nodeSubscriptions)
			connection.nodeSubscriptions = [{ name: PEER, url: `wss://${PEER}`, replicates: true, replicateByDefault: true }];
		return connection;
	};

	it('keeps a retrieval socket and its in-flight record request open', async () => {
		const { socket, session } = await connect(outbound(false));
		const pending = session.getRecord({ table: Records, id: 'remote' });
		const request = socket.sent.filter((frame) => frame[0] === GET_RECORD).at(-1);
		notifyShardingRecoveryChange(DATABASE);
		assert.deepEqual(socket.closes, []);
		socket.emit('message', encode([GET_RECORD_RESPONSE, request[1]]));
		assert.strictEqual(await pending, undefined);
	});

	it('closes a retrieval socket that starts a subscription after the change', async () => {
		const connection = outbound(false);
		const { socket } = await connect(connection);
		notifyShardingRecoveryChange(DATABASE);
		assert.deepEqual(socket.closes, []);
		connection.subscribe([{ name: PEER, url: `wss://${PEER}`, replicates: true, replicateByDefault: true }], true);
		assert.deepEqual(socket.closes, [REFRESH]);
		assert.ok(!socket.sent.some((frame) => frame[0] === SUBSCRIPTION_REQUEST), 'subscribed with the stale handshake');
	});

	it('closes an outbound subscription socket at once', async () => {
		const { socket } = await connect(outbound(true));
		notifyShardingRecoveryChange(DATABASE);
		assert.deepEqual(socket.closes, [REFRESH]);
	});

	it('keeps an inbound socket the peer has not subscribed on, and closes it when the peer subscribes', async () => {
		const { socket } = await connect();
		notifyShardingRecoveryChange(DATABASE);
		await processed(socket);
		assert.deepEqual(socket.closes, []);
		socket.emit('message', subscriptionRequest());
		await until(() => socket.closes.length, 'the close');
		assert.deepEqual(socket.closes, [REFRESH]);
		assert.ok(!socket.sent.some((frame) => frame[0] === COPY_COMPLETE), 'served the subscription');
	});

	it('closes an inbound socket the peer subscribed on at once', async () => {
		const { socket } = await connect();
		socket.emit('message', subscriptionRequest());
		await until(() => socket.sent.some((frame) => frame[0] === COPY_COMPLETE), 'the base copy');
		notifyShardingRecoveryChange(DATABASE);
		assert.deepEqual(socket.closes, [REFRESH]);
	});

	it('keeps an outbound socket whose subscriptions were emptied, even after it streamed', async () => {
		const connection = outbound(false);
		connection.nodeSubscriptions = [];
		const { socket } = await connect(connection);
		socket.emit('message', encode([COPY_START, Date.now(), 0, 0, {}]));
		await processed(socket);
		assert.deepEqual(socket.closes, [], 'the copy starts');
		notifyShardingRecoveryChange(DATABASE);
		assert.deepEqual(socket.closes, []);
	});

	it('keeps a retrieval socket when the change lands before the peer identifies', async () => {
		const { socket, session } = await connect(outbound(false), { changeBeforeIdentified: true });
		assert.deepEqual(socket.closes, []);
		const pending = session.getRecord({ table: Records, id: 'remote' });
		const request = socket.sent.filter((frame) => frame[0] === GET_RECORD).at(-1);
		socket.emit('message', encode([GET_RECORD_RESPONSE, request[1]]));
		assert.strictEqual(await pending, undefined);
	});

	it('closes an outbound subscription socket whose announcement predates the change before it subscribes', async () => {
		const { socket } = await connect(outbound(true), { changeBeforeIdentified: true });
		assert.deepEqual(socket.closes, [REFRESH]);
		assert.ok(!socket.sent.some((frame) => frame[0] === SUBSCRIPTION_REQUEST), 'subscribed with the stale handshake');
	});

	it('keeps an inbound socket whose peer unsubscribed, until it subscribes again', async () => {
		const { socket } = await connect();
		socket.emit('message', subscriptionRequest());
		await until(() => socket.sent.some((frame) => frame[0] === COPY_COMPLETE), 'the base copy');
		socket.emit('message', encode([SUBSCRIPTION_REQUEST, [], []]));
		await processed(socket);
		notifyShardingRecoveryChange(DATABASE);
		assert.deepEqual(socket.closes, []);
		socket.emit('message', subscriptionRequest());
		await until(() => socket.closes.length, 'the close');
		assert.deepEqual(socket.closes, [REFRESH]);
	});

	it('closes an inbound socket whose subscription setup is underway at the change', async () => {
		// a change at successive points of the handler's setup
		for (let turns = 0; turns < 40; turns++) {
			const { socket } = await connect();
			socket.emit('message', subscriptionRequest());
			for (let turn = 0; turn < turns; turn++) await Promise.resolve();
			notifyShardingRecoveryChange(DATABASE);
			await until(
				() => socket.closes.length || socket.sent.some((frame) => frame[0] === COPY_COMPLETE),
				'the close or the base copy'
			);
			assert.deepEqual(socket.closes, [REFRESH], `a change ${turns} microtasks after the request`);
			socket.close();
		}
	});

	for (const [frame, message] of [
		['COPY_START', () => encode([COPY_START, Date.now(), 0, 0, {}])],
		['an audit frame', () => Buffer.alloc(16)],
	])
		it(`closes a socket that never subscribed when it receives ${frame} after the change`, async () => {
			const { socket } = await connect(outbound(false));
			notifyShardingRecoveryChange(DATABASE);
			socket.emit('message', message());
			await until(() => socket.closes.length, 'the close');
			assert.deepEqual(socket.closes, [REFRESH]);
		});

	it('closes a socket that started receiving a stream without subscribing, at the change', async () => {
		const { socket } = await connect(outbound(false));
		socket.emit('message', encode([COPY_START, Date.now(), 0, 0, {}]));
		await processed(socket);
		assert.deepEqual(socket.closes, [], 'the copy starts');
		notifyShardingRecoveryChange(DATABASE);
		assert.deepEqual(socket.closes, [REFRESH]);
	});

	it('ignores a change to another database', async () => {
		const { socket } = await connect(outbound(true));
		notifyShardingRecoveryChange('anotherDatabase');
		assert.deepEqual(socket.closes, []);
	});
});
