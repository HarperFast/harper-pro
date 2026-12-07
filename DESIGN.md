# Design notes

- [A clone copies filesystem-only applications as the leader packaged them](cloneNode/DESIGN.md#a-clone-copies-filesystem-only-applications-as-the-leader-packaged-them): `node_modules` included from a leader that streams it (5.2.3+ over HTTP); an application it cannot copy keeps the clone Unavailable and uncloned.
- [A clone writes non-section root entries whole, in the same write as its flat params](cloneNode/DESIGN.md#a-clone-writes-non-section-root-entries-whole-in-the-same-write-as-its-flat-params): components, plugin settings, `models` and `studio` copied verbatim; sections and roots with excluded params stay flat params, where the exclusions apply.
- [Replication base-copy compatibility](replication/DESIGN.md#base-copy-peer-safety): reported 5.x peers receive historical copies; v4 and unidentified peers retain baseline verification.
- [Base-copy liveness](replication/DESIGN.md#non-obvious-behaviors): a retention copy follows core's per-log purge bounds, a sender names every origin it transmits, and a copy that cannot finish is held and reported as `stuckCopy` (notes 24–26).
- [Release backport verification](scripts/DESIGN.md#release-backport-verification): milestone targeting and the publication gate.
- [The release tarball bundles the locked JavaScript tree, never a host binary](build-tools/DESIGN.md#the-release-tarball-bundles-the-locked-javascript-tree-never-a-host-binary-build-prosh): core's bundler with pro's native roots unbundled, the dev/prod declaration rule, and what still floats.
