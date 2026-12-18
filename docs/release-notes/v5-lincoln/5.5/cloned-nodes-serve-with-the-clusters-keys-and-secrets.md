---
section: 'Replication'
---

### A Cloned Node Serves With the Cluster's Keys and Secrets

A node cloned from a RocksDB leader could report `Available` while its HTTP workers still rejected the cluster's Bearer tokens with `401`, held no secrets key and read none of the leader's secrets, until someone restarted it. A node that joined with `add_node` had the same gap for secrets. Three things changed:

- A clone now restarts its HTTP and replication workers after it has fetched the leader's keys and synchronized, and only then reports `Available`. The new workers verify tokens with the cluster's JWT keys, hold the secrets key and load their components with the leader's `processEnv` secrets set. If that restart fails, the node stays `Unavailable`. With `threads.count: 0` there are no workers to restart, so components keep the environment they loaded with; and a `processEnv` secret that the clone has received but not yet committed when a worker loads is set when workers next restart. A clone started with `--skip-sync-monitor` restarts its workers without waiting, so a `processEnv` secret that has not arrived by then is set when the workers next restart.
- Scoped secrets that arrive in a node's first copy of the system database now reach components that are already running, on a clone and on a node that joined with `add_node`. A `processEnv` secret is still read only when a component loads, so a node that joined with `add_node` needs a restart for it. Users and roles in that copy now re-check live subscriptions at once, instead of within five minutes.
- A leader now gives its secrets key to a clone that authenticates by certificate. Before, it refused every request for that key, so no clone received it. The leader must run a version with this change, so upgrade it before cloning from it. A clone whose key transfer fails stays `Unavailable` and retries at its next start. A node that is given its key through `HARPER_SECRETS_KEY_FD` or `HARPER_SECRETS_PRIVATE_KEY_B64` keeps that key and fetches none.

A clone that authenticates with a username and password, or a token, still receives no secrets key, so it cannot read the leader's secrets: use certificate authentication, or provide the key to the node yourself. A clone that does not replicate the `system` database receives no secrets at all. A node cloned by an earlier version keeps the secrets key it generated for itself; so does a clone that an earlier version left partway through its synchronization wait and this version resumes.
