---
section: 'Replication'
---

### Clones Store Data With the Cluster's Compression

A node cloned with credentials or a token now writes its databases with the leader's `storage.compression` (and `storage.rocks.compression`) from its first start, unless the node sets either one itself: in an install template, a command-line or environment setting, a `HARPER_*_CONFIG` variable, or a configuration file placed in its data root before its first start. A clone of an existing data root takes the leader's settings over that root's configuration file. It used to open its databases with the default codec, LZ4, before reading the leader's configuration, and kept writing LZ4 while its own configuration said compression was off. A cluster that turned compression off to stay able to roll back to 5.1.x lost that on every node added later. A leader whose configuration does not set `storage.compression` runs without compression, and its clones now do too. A clone whose build cannot open the leader's `storage.rocks.compression` codec exits before it installs, with an error asking you to set `storage.rocks.compression` on the node.

A clone that cannot read the leader's settings before it starts, which is a clone using certificate authentication, still opens with its own. When those differ from the configuration it clones, it stops before creating any database or joining the cluster: it logs an error naming both codecs and stays running as `Unavailable`, not marked as cloned. Restarting the Harper process on the same data root starts the clone over under the cloned codec, but its system database keeps files from the first start. To avoid that, set `storage.compression` on the node before its first start.
