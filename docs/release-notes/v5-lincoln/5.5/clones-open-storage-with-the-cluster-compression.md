---
section: 'Replication'
---

### Clones Store Data With the Cluster's Compression

A node cloned with credentials or a token now writes its databases with the leader's `storage.compression` (and `storage.rocks.compression`) from its first start, unless the node sets them itself. It used to open its databases with the default codec, LZ4, before reading the leader's configuration, and kept writing LZ4 while its own configuration said compression was off. A cluster that turned compression off to stay able to roll back to 5.1.x lost that on every node added later.

A clone that cannot read the leader's settings before it starts, which is a clone using certificate authentication, still opens with its own. When those differ from the configuration it clones, it stops before creating any database or joining the cluster: it logs an error naming both codecs and stays running as `Unavailable`, not marked as cloned. Restarting it on the same data root continues the clone under the cloned codec, but its system database keeps files from the first start. To avoid that, set `storage.compression` on the node before its first start.
