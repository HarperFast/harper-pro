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

## A clone opens RocksDB under the codec its configuration names

**Invariant.** A clone writes under the RocksDB codec its written config names. Its compression settings are its own
when one of its layers sets one (install template, CLI or environment, `HARPER_*_CONFIG`, or the root's config file as
it stood before the clone installed into it), else the leader's as a whole, a leader file without `storage.compression`
written as `false` since that leader runs it disabled. Core fixes one codec for the process at the first open
(`getRocksCompression`), so a clone that installs hands `install()` those settings (a certificate clone only its own,
since it cannot ask the leader first), and a clone whose running codec still differs once the config is written stops
before it creates a user database or calls `setNode()`. Writes an existing root could already make (its subscriptions,
direct operations) keep the running codec until the restart. Once Harper is running the stop clears the sync marker and
ends the attempt, so the restart runs setup again; before install, a codec this build lacks, the leader's or the node's
own, exits the process. A blank or null `storage.rocks.compression` in a layer core applies over the clone's (CLI,
environment, `HARPER_*_CONFIG`) is refused when the clone would write a codec, since core would run the blank instead.

**Why.** Cloning writes the leader's config after install and `main()` have opened the system database. Otherwise the
first process writes every user database and all replicated data under the default codec while the file names another,
and the workers restarted under that file cannot reopen the families the main thread holds. Staging and the written file
must resolve one codec, and `createConfigFile` starts from core's defaults rather than the install template, so a
template's setting reaches the file only as one of the clone's own layers. Install writes over the root's config file
(and a template that is that file), so before its first install, once the leader's preflight passes, the clone keeps that
file's compression values with the root, durably and once (refusing a file it cannot read), where a retry finds them whatever happened to the clone attempt, until the clone completes. A
forced reclone of a completed clone records its file the same way: that node chose or accepted those values, and its
files are written under them. A root without that record was installed by something else, and its file cannot tell a
chosen compression from a staged or default one, so the clone takes the leader's and the stop catches a running codec
that differs. The clone ranks its own layers as the written file resolves on the next start: `createConfigFile` keeps
`HARPER_DEFAULT_CONFIG`'s paths over the clone's args, core's `run()` writes individual CLI and environment settings back
over those on every start (and the clone does the same after writing, so the check sees it), and `HARPER_CONFIG` and
`HARPER_SET_CONFIG` apply over both. Setup re-reads the
leader's config but writes compression from the copy install was staged from, so the file names the codec the process
opened. The config the clone writes says `cloned: false` until the clone completes, so a forced reclone that dies in
setup runs it again.

**Where.** `storageCodec.ts` (`withClonedCompression`, `rootCompressionRecord`, `CloneCodecRefusedError`);
`cloneNode.ts` (`clonedConfigArgs`, which staging and `cloneConfig` share, `recordRootCompression`,
`recordedRootCompression`, `clearRootCompressionRecord`, `installerReadsSetting`, `assertRunningCodecMatchesConfig`). Tests:
`unitTests/cloneNode/storageCodec.test.mjs`, `integrationTests/cloneNode/cloneCompression.test.mjs`.
