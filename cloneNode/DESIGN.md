# cloneNode design notes

## A clone copies filesystem-only applications as the leader packaged them

**Invariant.** A clone marked `cloned` and `Available` holds every filesystem-only application of its
leader — one without a config `package`, so nothing reinstalls it on start. An application it could not
copy stops clone setup: the node stays running, Unavailable and uncloned, and the next start replays setup.
A dot-prefixed directory (`.git`) is not an application: the loader never loads one and
`package_component` refuses its name, so the clone skips it. Any other name outside `PROJECT_NAME_PATTERN`
stops setup without a request: `package_component` would refuse it, or cut `app.v2` to `app` and return a
different application.

**`node_modules` only from a leader that streams it.** Over HTTP from a leader on 5.2.3 or later, the
clone requests each application with its `node_modules` and streams it, so the leader holds no
archive-sized buffer. Rebuilding with `npm install` loses whatever npm cannot reproduce: a `file:`
dependency into `node_modules`, a bundler's private workspace packages, and a payload deploy's
request-scoped install options and registry credentials (harper-pro#1047). A leader that cannot stream —
v4, v5 before 5.2.3, or any leader under cert auth, whose replication socket carries one buffered message —
gets the request without `node_modules` and npm rebuilds it, with a log line saying packages that exist only
there will be missing. Buffering `node_modules` would cost the serving leader about 4.7× the archive, and
before 5.3.0 the archive also carries the leader's own install through the loader's link
(`node_modules/harper`, or `node_modules/harperdb` on v4): 80 MB of base64 for a two-file app on a v4.7
leader. From 5.2.3 to 5.2.x that install still streams with each application; the clone's loader replaces
it with its own link. A leader whose version the clone cannot read stops the clone (retryable) rather than
risk the rebuild.

**Where.** `applicationClone.ts` (`cloneFilesystemOnlyApplications`, `streamsPackages`);
`cloneNode.ts` `chooseTransfer` and `leaderVersion` (`registration_info`); `leaderHTTP.ts` streams the
archive. Tests: `unitTests/cloneNode/applicationClone.test.mjs`, `integrationTests/cloneNode/cloneNode.test.mjs`,
`integrationTests/cluster/cloneFromLegacy.test.mjs`.

**Limits.** The copy is core's package of the leader's tree: links dereferenced, core's exclusions
applied. Until HarperFast/harper#3207 ships, the leader still packs its install through the loader link
inside every npm sub-component; the clone's loader replaces each copy with its own link. Copying assumes
leader and clone share a platform, as any payload deploy that carries `node_modules` already does. Over a
buffered transfer, an application whose own files compress past about 384 MiB exceeds V8's string limit on
the leader and stops the clone. Success means the application was prepared, not that its workers loaded
it.

## A clone chooses its shard, and takes a sharded database's tables from the cluster

**Invariant.** A clone holds the shard it chose, never its leader's, and resolves it before writing config or
joining. In a database the leader reports as sharded, a clone never creates a table: each arrives with its policy
from its `@sharded` declaration or the cluster's `DB_SCHEMA`, after the leader's exact map is installed.

**Why.** `describe_all` carries no policy. A plain table refuses first activation (`prepareResidencyDeclaration`),
then every `DB_SCHEMA` frame for it throws, on the `system` stream too, so the map that would unblock activation
never arrives, and the leader holds its database over the disagreement. Core's refusal is correct: an empty table
is not evidence of no history. The map goes first, before config or applications reach disk, because a restart
with those on disk activates `@sharded` during boot and installs a default map that conflicts with a custom one.

**Readiness.** `Available` needs each sharded database's own status at `available`, since the leader's watermark
says nothing about the owned copy from a same-shard peer. `waitingOrigins` does not count: it includes any peer
that is down. A marker that is not `shardAware`
came from an older binary: setup replays, and a shard only in its config file is refused as possibly inherited.

**Choice.** `auto` and `replica` read slot ownership from the same map rows the clone installs, not from
`cluster_status`, so the choice and the installed map cannot disagree and an older leader still answers.

**Where.** `cloneShard.ts` (`chooseCloneShard`), `cloneNode.ts` (`readLeaderShardMaps`, `cloneSchemas`),
`syncMonitor.ts` (`checkSyncStatus`). Test: `integrationTests/cluster/cloneShardedLeader.test.mjs`.

## A clone is Available only after its workers are replaced onto what it cloned

**Invariant.** A clone that monitors its sync publishes `Available` only after `refreshClonedWorkers` has
replaced its HTTP and replication workers, which happens after key setup and after the system database has
synchronized. A restart that is declined, reports nothing, keeps a worker on its old thread, leaves a
replacement unstarted or is cut short by shutdown fails the clone: the node stays Unavailable and uncloned. The next start skips the setup
it completed, monitors the sync again and retries the restart.

**Why.** A worker takes three things only when it starts: its JWT key cache
(`clearJWTRSAKeysCache` clears the calling thread alone), the file-tier secrets key, and the `processEnv`
secrets it puts in `process.env` as it loads its components. The workers serving until then started before
`setNode`, so they hold the install's own JWT keys, no secrets key and none of the leader's secrets. Scoped
secrets need no restart: the base copy's reload marker reaches each thread's live subscription
(`SYSTEM_RELOAD_TABLES` in `replication/replicationConnection.ts`).

**Synchronized means durable.** The sync monitor reads the received-version watermark at the copy's start
as "the copy is here". The sequence update carrying that version is decoded while the copied rows are still
committing, so the connection holds it until the pass is durable at its start
(`createReceivedVersionHold` in `replication/replicationConnection.ts`). Otherwise the replacement workers
load before the rows they are replaced for can be read.

**The secrets key.** The leader serves it only to a peer it verified by certificate (`keyResolver` in
`security/keyService.ts`), so a clone that authenticates another way does not ask. For a certificate clone
a refusal (a leader from before this), or a leader with no key, lets the clone continue; a transfer that
fails any other way stops it (`secretsKeyRefusal`), because a node marked cloned without the key generates
its own at its next start. A node whose key was injected fetches none: a
key file beside injected material disables custody at the next start. On a clone over an install that has
a key, the main thread reloads from disk (`activateFileCustodyFromDisk`), so it and the new workers hold
both keys and encrypt with the cloned one: the newest key file is the active one, so `persistActiveKeyFile`
dates the cloned file past every other.

**Limits.** Only the base copy is held to durable. A row written on the leader after the copy began arrives
by ordinary replication, whose watermark advances on receipt, so a `processEnv` secret set during the
clone can be missing from a replacement worker until a worker next starts. A clone that skips the sync
monitor restarts its workers without waiting for the copy at all. Job workers are not restarted. With `threads.count: 0` the components already
loaded on the main thread keep the environment they loaded with. A sync marker written with setup complete
by a binary that could not fetch the key resumes without fetching it.

**Where.** `cloneNode.ts` (`refreshClonedWorkers`, `monitorSync`, `cloneEnvSecretsKeys`), `workerRefresh.ts`
(`refreshServingWorkers`), `secretsKeyClone.ts`. Tests: `unitTests/cloneNode/workerRefresh.test.mjs`,
`unitTests/cloneNode/secretsKeyClone.test.mjs`, `unitTests/security/keyCustodyComponent.test.mjs`,
`unitTests/replication/receivedVersionHold.test.mjs`,
`integrationTests/cloneNode/cloneSecretsAndKeys.test.mjs`.
