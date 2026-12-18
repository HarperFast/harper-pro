---
section: 'Replication'
---

### A Cloned Node Serves With the Cluster's Keys and Secrets

A node cloned from a RocksDB leader could report `Available` while its HTTP workers still rejected the cluster's Bearer tokens with `401`, held no secrets key and read none of the leader's secrets, until someone restarted it. A node that joined with `add_node` had the same gap for secrets. Three things changed:

- A clone now restarts its HTTP and replication workers after it has fetched the leader's keys and synchronized, and only then reports `Available`. The new workers verify tokens with the cluster's JWT keys, hold the secrets key and start with the leader's `processEnv` secrets in their environment. If that restart fails, the node stays `Unavailable`.
- Secrets that arrive in a node's first copy of the system database now reach components that are already running, without a restart. Users and roles in that copy now re-check live subscriptions at once, instead of within five minutes.
- A leader now gives its secrets key to a clone that authenticates by certificate. Before, it refused every request for that key, so no clone received it.

A clone that authenticates with a username and password, or a token, still receives no secrets key: use certificate authentication, or provide the key to the node yourself.
