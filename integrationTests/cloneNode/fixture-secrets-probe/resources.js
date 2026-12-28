import { threadId } from 'node:worker_threads';
import { Resource, secrets } from 'harper';

// Read once while this thread loads the component, as application code that configures itself at startup does.
const globalAtLoad = process.env.CLONE_PROBE_GLOBAL;
const lateGlobalAtLoad = process.env.CLONE_PROBE_GLOBAL_LATE;

let subscribed;
(async () => {
	for await (const value of secrets.subscribe('CLONE_PROBE_SCOPED')) subscribed = value;
})();

function readScoped() {
	try {
		return secrets.CLONE_PROBE_SCOPED;
	} catch (error) {
		return `unreadable: ${error.message}`;
	}
}

export class SecretsProbe extends Resource {
	get() {
		return {
			threadId,
			scoped: readScoped(),
			subscribed,
			globalAtLoad,
			lateGlobalAtLoad,
			globalNow: process.env.CLONE_PROBE_GLOBAL,
		};
	}
}
