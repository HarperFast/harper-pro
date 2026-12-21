---
section: 'Replication'
order: 50
---

### A Record-Lock Home Map Apply That Names Its Generation Refuses Itself Once Overtaken

A `record_lock_apply_homes` call that passes `generation` (one past the highest generation the caller read, which `record_lock_propose_homes` returns) now says when another change got there first. If a named node has already acted on that generation with a different map, or on any later generation, the answer carries `stale` with the `step` that found it (`survey`, `stage` or `activate`), the `currentGeneration` those nodes reported, and the `nodes`. Read the map again and send a new call: a stale call cannot succeed. When the survey finds it, the answer is `409`/`refused` with nothing written, ahead of the survey's other refusals. When a node refuses a stage or activation, it stays `503`/`incomplete`, and the call may have staged or activated on some or all nodes before it was overtaken. The check compares generations, not members: before stopping a node removed from the map, make sure no call without `generation` that names it is pending, and apply a generation at least as high as every pending call that names it, even when the map already leaves it out. A call without `generation` still opens the next generation over whatever map it finds. See [Cluster Record Locks](/reference/v5/replication/overview#cluster-record-locks).
