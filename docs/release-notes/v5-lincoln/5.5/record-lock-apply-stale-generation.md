---
section: 'Replication'
order: 50
---

### A Record-Lock Home Map Apply That Names Its Generation Refuses Itself Once Overtaken

A `record_lock_apply_homes` call that passes `generation` (one past the highest generation the caller read, which `record_lock_propose_homes` returns) now says when another change got there first. If a named node has already acted on that generation or a later one with a different map, the answer carries `stale` with the `step` that found it (`survey`, `stage` or `activate`), the `currentGeneration` those nodes reported, and the `nodes`. A stale call is never applied: read the map again and send a new call. The status and outcome are unchanged: `409`/`refused` with nothing written when the survey finds it, `503`/`incomplete` when a node refuses a stage or activation. A call without `generation` still opens the next generation over whatever map it finds. See [Cluster Record Locks](/reference/v5/replication/overview#cluster-record-locks).
