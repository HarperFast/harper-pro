/**
 * Clone sync verification reads the received-version watermark at a base copy's start as "the copy is here".
 * The sequence update that carries that version is decoded while the copied rows are still committing, so the
 * connection holds it until the pass is durable at its start.
 */

import assert from 'node:assert/strict';
import { copyPassAwaitingDurableStart, createReceivedVersionHold } from '#src/replication/replicationConnection';

const pass = (overrides = {}) => ({
	passId: 1,
	startTime: 1000,
	resumed: false,
	resumedWithWidening: false,
	seqDurableAtCopyStart: false,
	completeReceived: false,
	restored: false,
	...overrides,
});

describe('the received-version watermark during a base copy', () => {
	let published;
	let hold;
	beforeEach(() => {
		published = [];
		hold = createReceivedVersionHold((version) => published.push(version));
	});

	it('holds the closing sequence update until the pass is durable at its start', () => {
		const copying = pass();
		hold.note(1000, copying, false);
		hold.note(1005, copying, false);
		assert.deepEqual(published, []);
		copying.seqDurableAtCopyStart = true;
		hold.release(copying);
		assert.deepEqual(published, [1005]);
		hold.release(copying);
		assert.deepEqual(published, [1005], 'released once');
	});

	it('publishes at once outside a copy, below the copy start, and after the pass is durable', () => {
		hold.note(500, undefined, false);
		hold.note(999, pass(), false);
		hold.note(1000, pass({ seqDurableAtCopyStart: true }), false);
		hold.note(1000, pass({ restored: true }), false);
		hold.note(1000, pass({ startTime: 0 }), false);
		assert.deepEqual(published, [500, 999, 1000, 1000, 1000]);
	});

	it('publishes at once for a projection, which has no commit to wait for', () => {
		hold.note(1000, pass(), true);
		assert.deepEqual(published, [1000]);
	});

	it('a late commit of a replaced pass releases nothing the new pass is holding', () => {
		const replaced = pass({ passId: 1 });
		const current = pass({ passId: 2, startTime: 2000 });
		hold.note(1000, replaced, false);
		hold.note(2000, current, false);
		hold.release(replaced);
		assert.deepEqual(published, []);
		hold.release(current);
		assert.deepEqual(published, [2000], 'and the replaced pass never published what it held');
	});

	it('a late commit of a replaced pass publishes nothing once the new pass has started', () => {
		const replaced = pass();
		hold.note(1000, replaced, false);
		hold.drop();
		hold.release(replaced);
		assert.deepEqual(published, []);
	});

	it('releases nothing for a pass that held nothing', () => {
		hold.release(pass());
		assert.deepEqual(published, []);
	});

	it('names the pass a sequence update must wait for', () => {
		assert.equal(copyPassAwaitingDurableStart(pass(), 1000), true);
		assert.equal(copyPassAwaitingDurableStart(pass(), 999), false);
		assert.equal(copyPassAwaitingDurableStart(undefined, 1000), false);
	});
});
