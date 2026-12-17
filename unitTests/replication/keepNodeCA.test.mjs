import assert from 'node:assert';
import { getIdOfRemoteNode } from '#src/core/resources/nodeIdMapping';
import { transaction } from '#src/core/resources/transaction';
import { getHDBNodeTable } from '#src/replication/knownNodes';

const PEER = 'keep-node-ca-peer';
const URL = 'wss://keep-node-ca-peer.test:9933';
const CA = '-----BEGIN CERTIFICATE-----\nkeep-node-ca original\n-----END CERTIFICATE-----';
const ROTATED_CA = '-----BEGIN CERTIFICATE-----\nkeep-node-ca rotated\n-----END CERTIFICATE-----';
const CA_INFO = { subject: 'CN=keep-node-ca original' };

// The shape replication's apply loop gives a received write: a source context, and the origin's node id and version.
async function applyFromOrigin(record, { fullUpdate = true } = {}) {
	const Nodes = getHDBNodeTable();
	// just newer than the stored row, so the next local write is newer still
	const version = Nodes.primaryStore.getEntry(PEER).version + 0.001;
	while (Date.now() <= version) await new Promise((resolve) => setTimeout(resolve, 1));
	const nodeId = getIdOfRemoteNode('keep-node-ca-origin', Nodes.auditStore);
	const context = { source: {}, sourceApply: true, timestamp: version };
	return transaction(context, async () => {
		const resource = await Nodes.getResource(PEER, context, { ensureLoaded: false });
		return resource._writeUpdate(PEER, record, fullUpdate, { isNotification: true, nodeId, version });
	});
}

const stored = () => getHDBNodeTable().primaryStore.getSync(PEER);

describe('an hdb_nodes write without a ca keeps the ca the row already has (host-manager#419)', function () {
	this.timeout(20_000);
	beforeEach(async () => {
		await getHDBNodeTable().put(PEER, { name: PEER, url: URL, replicates: true, ca: CA, ca_info: CA_INFO });
	});
	afterEach(async () => {
		await getHDBNodeTable().delete(PEER);
	});

	it('keeps it through a local full put of { name, replicates, url }', async () => {
		await getHDBNodeTable().put(PEER, { name: PEER, replicates: true, url: URL });
		assert.strictEqual(stored().ca, CA);
		assert.deepEqual({ ...stored().ca_info }, CA_INFO);
		assert.strictEqual(stored().replicates, true);
	});

	it('keeps it through a local put or patch whose ca is null or undefined', async () => {
		await getHDBNodeTable().put(PEER, { name: PEER, url: URL, ca: null });
		assert.strictEqual(stored().ca, CA);
		await getHDBNodeTable().patch({ name: PEER, url: URL, ca: undefined });
		assert.strictEqual(stored().ca, CA);
		await getHDBNodeTable().patch({ name: PEER, ca: null });
		assert.strictEqual(stored().ca, CA);
	});

	it('keeps the stored ca_info with the kept ca, whatever ca_info the write carries', async () => {
		await getHDBNodeTable().put(PEER, { name: PEER, url: URL, ca_info: { subject: 'CN=another' } });
		assert.strictEqual(stored().ca, CA);
		assert.deepEqual({ ...stored().ca_info }, CA_INFO);
	});

	it("clears it with an explicit ca: ''", async () => {
		await getHDBNodeTable().patch({ name: PEER, ca: '' });
		assert.strictEqual(stored().ca, '');
	});

	it('keeps it through a replicated full put of { name, replicates, url }', async () => {
		await applyFromOrigin({ name: PEER, replicates: true, url: URL });
		assert.strictEqual(stored().ca, CA);
		assert.deepEqual({ ...stored().ca_info }, CA_INFO);
	});

	it('keeps it through a replicated frozen record and a replicated patch with a null ca', async () => {
		await applyFromOrigin(Object.freeze({ name: PEER, replicates: true, url: URL }));
		assert.strictEqual(stored().ca, CA);
		await applyFromOrigin({ ca: null, replicates: false }, { fullUpdate: false });
		assert.strictEqual(stored().ca, CA);
		assert.strictEqual(stored().replicates, false);
	});

	it('replaces it with a ca the write carries, locally and through replication', async () => {
		await getHDBNodeTable().put(PEER, { name: PEER, url: URL, ca: ROTATED_CA });
		assert.strictEqual(stored().ca, ROTATED_CA);
		assert.strictEqual(stored().ca_info, undefined, 'a put that carries its own ca keeps none of the old row');
		await applyFromOrigin({ name: PEER, url: URL, ca: CA });
		assert.strictEqual(stored().ca, CA);
		await getHDBNodeTable().patch({ name: PEER, ca: ROTATED_CA });
		assert.strictEqual(stored().ca, ROTATED_CA);
	});

	it('still deletes the row, and a later ca-less put after the delete has no ca', async () => {
		await getHDBNodeTable().delete(PEER);
		assert.strictEqual(stored(), null);
		await getHDBNodeTable().put(PEER, { name: PEER, replicates: true, url: URL });
		assert.strictEqual(stored().ca, undefined);
	});
});
