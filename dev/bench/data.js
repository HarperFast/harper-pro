window.BENCHMARK_DATA = {
  "lastUpdate": 1798876145497,
  "repoUrl": "https://github.com/HarperFast/harper-pro",
  "entries": {
    "YCSB Cluster Throughput": [
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9afa7ea758d05eb7b067e91af5b19f20bb40c3ab",
          "message": "feat: Sync Core (#365)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-13T11:50:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/9afa7ea758d05eb7b067e91af5b19f20bb40c3ab"
        },
        "date": 1781435621061,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10001.61,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 22506.98,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 8384.77,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9546.23,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4584.27,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2034.5,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "2cb2f0d23bb86e15b77cba10ecf481371d5950e0",
          "message": "test(replication): authoritative-table blob byte-integrity after receive-side save failure\n\nAdds a stress-gated integration regression guard under integrationTests/cluster/ for the\nauthoritative (non-caching) blob path: a receive-side blob save fails on the follower\nmid-stream, the follower restarts, and after the watermark-driven re-stream every record's\nfile-backed blob must be present, full-size, and byte-for-byte correct -- verified with the\nSOURCE node offline so a read cannot re-source and mask a missing blob.\n\n  - fixture-large-blob-authoritative: a plain @table @export AuthLocation (NO sourcedFrom)\n    with a SeedAuthLocation GET endpoint that writes deterministic 50 KB file-backed blobs,\n    and an AuthLocationImage resource serving the raw bytes for byte-exact verification. The\n    component is deployed to BOTH nodes (replicated to the leader for schema+data, and\n    explicitly to the follower so it serves the REST export used by the integrity check).\n  - reuses #368's fixture-blob-fail-transient injector to fail one receive-side blob save.\n\nStacks on #368 (the blob-gap durability watermark): this test passes on the watermark\nreceive path -- the follower converges with no wedge and the disrupted record's blob is\nre-saved by the natural same-version overwrite of the re-streamed record.\n\nNOTE: this commit drops the core-side repair from harper PR #1281. That PR added a dedicated\nrepair at the identity-tie duplicate-drop in core Table._writeUpdate, on the theory that the\nre-streamed authoritative record arrives as an identity-tie duplicate and is dropped, leaving\nthe row's blob reference dangling. Empirical testing on the watermark-based #368 path showed\notherwise: across repeated runs the disrupted record's blob is reliably re-saved by the\nnatural same-version overwrite (the audit-walk auditStore.get lookup that gated the repair\nbranch reliably misses, so the record never reaches the tie-drop), and the repair branch never\nfired. The core submodule pointer is therefore reverted to #368's base (no repair), and this\ntest is retained as the lasting value: it guards the data-integrity OUTCOME rather than the\nmechanism. See PR #1281 for the disposition.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-13T22:03:22Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/2cb2f0d23bb86e15b77cba10ecf481371d5950e0"
        },
        "date": 1781526616557,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 1817.69,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 5914.16,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 4964.76,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 3500.79,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 1903.74,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 789.13,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "cefb6ceffc74f839117eafa1ae372d9dd5b2f513",
          "message": "5.1.2",
          "timestamp": "2026-06-16T05:02:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cefb6ceffc74f839117eafa1ae372d9dd5b2f513"
        },
        "date": 1781611887311,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 1740.76,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 21349.12,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 3756.52,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 3604.52,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 2400.38,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 970.34,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fa16ed40a85d6d09f745ac31dfc847fc3bdfe593",
          "message": "feat: Sync Core (#407)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-17T11:49:59Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/fa16ed40a85d6d09f745ac31dfc847fc3bdfe593"
        },
        "date": 1781697070124,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 11040.41,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 22512.59,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21524.37,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 4368.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4464.64,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1475.55,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bdadb1ecf3587a1cf3f46b239abf449c092ddc9e",
          "message": "test(fixture): remove artificial async delays from blob generator in cluster test fixture (#408)\n\nThe sourcedFrom blob used 150 async yields with 0–9ms delays (total ~675ms). After\nharper#1341 (fix blob cleanup on skipped replication applies), the replication commit for\na received record now awaits the blob's save promise before committing — intentional, so\nthe record isn't stored before its blob is durable. This pushed the effective commit time\nfor Location/2 on node 1 past the test's 500ms wait, causing `bodyFrom1.random !==\nbodyFrom2.random` because node 1 re-invoked the source's get() independently.\n\nRemove the per-yield delays (they were ornamental). The generator now completes\nsynchronously, the blob saves in one I/O burst, and the 500ms replication window is ample.\n\nFixes the consistent shard 4/4 failure across all Node versions (v22/v24/v26) introduced\nby harper#1341 + hp#405 for the v5.1.4 release.\n\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-17T15:12:30Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/bdadb1ecf3587a1cf3f46b239abf449c092ddc9e"
        },
        "date": 1781782942577,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9836.19,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 23703.73,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 6036.49,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 8708.69,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 2816.88,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1398.94,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "24818b15a78e5b08f72bdd7ec5d3f999be68b140",
          "message": "bench-runner: support org-level runner registration (default SCOPE=org)\n\nThe ephemeral bench runner was hard-coded to a repo-scoped registration on\nHarperFast/harper-pro, so only harper-pro workflows could use the harper-bench\nhost. Register at org scope by default (org URL + org registration token) so a\nsingle host loop — and thus a single job at a time, preserving comparable perf\nnumbers — serves every HarperFast repo's bench workflow (e.g. harper's new\nperf-benchmarks-nightly). SCOPE=repo restores the previous single-repo behavior.\n\nRequires the gh token to carry the admin:org scope for org-token minting.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-18T23:59:31Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/24818b15a78e5b08f72bdd7ec5d3f999be68b140"
        },
        "date": 1781869645385,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10192.49,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25347.88,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21788.42,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5692.56,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5588.09,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2118.18,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "28c831017a8dd58ad82a1e0daabfb71622928e63",
          "message": "Release v5.1.6",
          "timestamp": "2026-06-19T20:38:43Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/28c831017a8dd58ad82a1e0daabfb71622928e63"
        },
        "date": 1781954358791,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9341.51,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27250.49,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12602.1,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 8246.48,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4604.81,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2005.73,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b8e54ddc0645a34eda496b044ad6264a405e1c8a",
          "message": "feat: Sync Core (#441)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-20T11:44:39Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b8e54ddc0645a34eda496b044ad6264a405e1c8a"
        },
        "date": 1782041522254,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7326.85,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20929.95,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15696.45,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7365.94,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4961.97,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2529.77,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "85f176c70401f4d08b04f35f0e67b23697048426",
          "message": "feat: Sync Core (#447)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-21T11:54:27Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/85f176c70401f4d08b04f35f0e67b23697048426"
        },
        "date": 1782130983547,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 11617.49,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26253.74,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 23915.21,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10780.04,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 7417.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3364.02,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6bb5289f313591b428a4ec92e43c1be7581df551",
          "message": "test(cluster): promote QA-campaign cluster regression tests (#442)\n\n* test(cluster): promote QA-campaign cluster regression tests\n\nAdd three cluster regression tests verified passing on main:\n- replicationConflictDeterminism: LWW convergence, no split-brain, addTo CRDT merge\n- typedStructReplicationDivergence: randomAccessFields:true replication across pre-diverged/late-join/restart (#1163 guard)\n- blobOrphanFullCopyConverges: TTL-orphaned blobs don't wedge full-copy (#403/#405/#429 guard)\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>\n\n* test(cluster): rename QA fixtures to match test names\n\nfixture-qa014-conflict      -> fixture-replication-conflict-determinism\nfixture-qa178-struct-dict   -> fixture-typed-struct-replication-divergence\nfixture-qa177-blob-ttl-copy -> fixture-blob-orphan-full-copy-converges\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* fix(lint): prefix unused label param with underscore\n\n---------\n\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-23T00:03:20Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/6bb5289f313591b428a4ec92e43c1be7581df551"
        },
        "date": 1782219289618,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9898.5,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 29619.4,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 23280.75,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 11475.1,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 8831.65,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3511.87,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "4cc414043c2bfec5727ea0ff3ce59800a1adc789",
          "message": "Release v5.1.11",
          "timestamp": "2026-06-24T02:09:53Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/4cc414043c2bfec5727ea0ff3ce59800a1adc789"
        },
        "date": 1782300280001,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10816.59,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27266.79,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22814.34,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9892.38,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 8637.64,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2940.89,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "714c0743ba6d7d62c7b69da900e5ecbd12fcb771",
          "message": "Release v5.1.14",
          "timestamp": "2026-06-25T18:45:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/714c0743ba6d7d62c7b69da900e5ecbd12fcb771"
        },
        "date": 1782473109715,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10904.94,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26948.42,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21240.46,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 11796.67,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 7339.28,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2917.41,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2abdcd084443dcf8172dc94704ef5fec9637ee1",
          "message": "feat: Sync Core (#493)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-26T12:36:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d2abdcd084443dcf8172dc94704ef5fec9637ee1"
        },
        "date": 1782558084557,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10316.02,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27034.57,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22742.91,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9438.21,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 7811.36,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3598.01,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2abdcd084443dcf8172dc94704ef5fec9637ee1",
          "message": "feat: Sync Core (#493)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-26T12:36:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d2abdcd084443dcf8172dc94704ef5fec9637ee1"
        },
        "date": 1782644898756,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10319.9,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26716.35,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22935.29,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10606.94,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 7480.74,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3244,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2abdcd084443dcf8172dc94704ef5fec9637ee1",
          "message": "feat: Sync Core (#493)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-26T12:36:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d2abdcd084443dcf8172dc94704ef5fec9637ee1"
        },
        "date": 1782734569475,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10311.18,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27234.39,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22909.92,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 8981.66,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 8556.84,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3521.08,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5572723f24f7f407051b89f157a60e60853cc627",
          "message": "chore(deps): update actions/checkout action to v7 (#501)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-29T15:12:27Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/5572723f24f7f407051b89f157a60e60853cc627"
        },
        "date": 1782776795381,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10681.3,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27531,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22708.51,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 8896.54,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 7856.3,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3006.59,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Nathan Heskew",
            "username": "heskew",
            "email": "nathan@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "11fda005b62c5e319a61ba55888a978abb023791",
          "message": "Merge pull request #503 from HarperFast/chore/bump-ai-review-prompts-67d7611\n\nchore(ci): bump ai-review-prompts to 9cf49d2 (calibration #70 + prompt-ref tracking #71)",
          "timestamp": "2026-06-30T04:46:05Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/11fda005b62c5e319a61ba55888a978abb023791"
        },
        "date": 1782818756190,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 11269.8,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27243.77,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21443.49,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10369.12,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 8105.75,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3023.2,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Nathan Heskew",
            "username": "heskew",
            "email": "nathan@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "11fda005b62c5e319a61ba55888a978abb023791",
          "message": "Merge pull request #503 from HarperFast/chore/bump-ai-review-prompts-67d7611\n\nchore(ci): bump ai-review-prompts to 9cf49d2 (calibration #70 + prompt-ref tracking #71)",
          "timestamp": "2026-06-30T04:46:05Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/11fda005b62c5e319a61ba55888a978abb023791"
        },
        "date": 1782905299088,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9623.38,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 29047.14,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 23551.62,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10979.54,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 7282,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3915.93,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "b9f083c2b94a8570a181ea59afd087b5b0401358",
          "message": "Release v5.1.15",
          "timestamp": "2026-07-01T14:20:09Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b9f083c2b94a8570a181ea59afd087b5b0401358"
        },
        "date": 1782991131166,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10646.38,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27018.43,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22932.7,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9372.1,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 6535.15,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2627.48,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f379f162996d6f7562c945dd26be9b639d4a142d",
          "message": "Make replication connection state authoritative via shared memory (W1, #431) (#445)\n\n* Make replication connection state authoritative via shared memory (W1, #431)\n\nThe main thread infers each outbound (db,peer) subscription's connected\nstate from edge-triggered worker->main messages, which desync when a\nterminal/idle state is reached without a 'close' (open-but-idle wedge,\ninto the existing per-(db,peer) shared-memory Float64Array (slots 9-12:\nstate/liveness/error-code/error-time). The main thread reads it as truth:\ncluster_status reports the accurate connected plus a new lastConnectionError\n(#214), and reconcileWorkers corrects the inferred flag against it, feeding\nthe existing wedge recovery.\n\nconnected = CONNECTED state AND fresh liveness, so a worker that died or\nwedged without writing DOWN still reads down once liveness goes stale.\nLiveness is written at the NODE_NAME handshake, on pong, and on received\ndata; a backpressure pause refreshes it (matching shouldTerminateIdlePing's\npauseReasons exemption). LIVENESS_STALE_MS derives from PING_TIMEOUT.\n\nFirst of two PRs for W1 (#431); this is the state-truth data plane.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>\n\n* Write wall-clock Date.now() to liveness slot in the backpressure-pause refresh\n\nLAST_LIVENESS_TIME_POSITION holds a wall-clock timestamp that the main thread\ncompares against Date.now() in deriveConnectionTruth. The backpressure-pause\nrefresh in sendPing was writing lastByteActivity (performance.now(), a monotonic\nclock relative to process start), so the slot would read as far in the past and\na healthy-but-paused link would be marked stale/down — the opposite of the\nrefresh's intent. Write Date.now() instead, matching every other liveness write.\n\nAddresses the gemini-code-assist critical review finding on #445.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-07-02T15:52:45Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/f379f162996d6f7562c945dd26be9b639d4a142d"
        },
        "date": 1783077275677,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 11127.73,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27174.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 23002.22,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9663.75,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 8014.4,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3668.41,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f379f162996d6f7562c945dd26be9b639d4a142d",
          "message": "Make replication connection state authoritative via shared memory (W1, #431) (#445)\n\n* Make replication connection state authoritative via shared memory (W1, #431)\n\nThe main thread infers each outbound (db,peer) subscription's connected\nstate from edge-triggered worker->main messages, which desync when a\nterminal/idle state is reached without a 'close' (open-but-idle wedge,\ninto the existing per-(db,peer) shared-memory Float64Array (slots 9-12:\nstate/liveness/error-code/error-time). The main thread reads it as truth:\ncluster_status reports the accurate connected plus a new lastConnectionError\n(#214), and reconcileWorkers corrects the inferred flag against it, feeding\nthe existing wedge recovery.\n\nconnected = CONNECTED state AND fresh liveness, so a worker that died or\nwedged without writing DOWN still reads down once liveness goes stale.\nLiveness is written at the NODE_NAME handshake, on pong, and on received\ndata; a backpressure pause refreshes it (matching shouldTerminateIdlePing's\npauseReasons exemption). LIVENESS_STALE_MS derives from PING_TIMEOUT.\n\nFirst of two PRs for W1 (#431); this is the state-truth data plane.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>\n\n* Write wall-clock Date.now() to liveness slot in the backpressure-pause refresh\n\nLAST_LIVENESS_TIME_POSITION holds a wall-clock timestamp that the main thread\ncompares against Date.now() in deriveConnectionTruth. The backpressure-pause\nrefresh in sendPing was writing lastByteActivity (performance.now(), a monotonic\nclock relative to process start), so the slot would read as far in the past and\na healthy-but-paused link would be marked stale/down — the opposite of the\nrefresh's intent. Write Date.now() instead, matching every other liveness write.\n\nAddresses the gemini-code-assist critical review finding on #445.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-07-02T15:52:45Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/f379f162996d6f7562c945dd26be9b639d4a142d"
        },
        "date": 1783162675208,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9866.81,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27924.36,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 23843.56,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10760.38,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 8226.79,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3542.02,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bcd9c8f54156141e9136bb52f81c1efeaa245dd0",
          "message": "feat: Sync Core (#519)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-04T18:36:06Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/bcd9c8f54156141e9136bb52f81c1efeaa245dd0"
        },
        "date": 1783249343803,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9986.2,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27814.79,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 24416.46,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 11404.36,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 9695.43,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3761.65,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bcd9c8f54156141e9136bb52f81c1efeaa245dd0",
          "message": "feat: Sync Core (#519)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-04T18:36:06Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/bcd9c8f54156141e9136bb52f81c1efeaa245dd0"
        },
        "date": 1783338710368,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10459.2,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27586.17,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 23695.24,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 11574.2,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 9016.19,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3614.64,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "795d5cd24012feba06300ff535a1f0b63a9b0307",
          "message": "feat(replication): expose connection-truth liveness age in cluster_status (#431)\n\ncluster_status already reports the shared-memory connection truth (connected\noverride + lastConnectionError, from #445). Add the missing piece: lastLiveness,\nthe wall-clock of the link's last proof-of-life (handshake/pong/receive stamp).\nOperators — and the W1 watchdog-demotion soak — need to see how fresh the truth\nbehind `connected` is, distinguishing an actively-alive link from one nearing\nthe staleness window.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-07-06T04:17:25Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/795d5cd24012feba06300ff535a1f0b63a9b0307"
        },
        "date": 1783423238414,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9991.75,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 28862.66,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 24619.17,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 12901.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 10085.42,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3740.34,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lavinia",
            "username": "ldt1996",
            "email": "lavinia@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9af593e81ed571b369635fcdc71bd5e273d8a84b",
          "message": "fix(replication): bound the blob send path under backpressure (#534)\n\n* fix(replication): bound blob-send concurrency and sweep orphan blob streams every 60s\n\n* fix(replication): resolve writer drain wait on close, guard callback pushes with wsClosed, floor the sweep interval (review)",
          "timestamp": "2026-07-07T18:06:48Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/9af593e81ed571b369635fcdc71bd5e273d8a84b"
        },
        "date": 1783508445368,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10694.13,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27917.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 24284.43,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 12699.15,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 9524.61,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3718.64,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "e40e8ba4c90bd9395ea4cd33d30866942c7b8883",
          "message": "fix(replication): harden closeOnInboundMessageError logging (PR #511 review)\n\nGemini findings: guard the logger access fully (the log must never\nprevent the close) and make the decode-error log readable when the\ntable decoder is unknown.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-01T22:58:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e40e8ba4c90bd9395ea4cd33d30866942c7b8883"
        },
        "date": 1783682526252,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9816.99,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27596.26,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 24099.37,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10297.09,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 8666.33,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3593.28,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "c5850bde98a0fbb66ae55a8734761e7f5b49cd1f",
          "message": "test: guard every HARPER_BUILTIN_COMPONENTS entry has a defaultConfig.yaml key\n\nPer PR #560 review: nothing previously enforced that a built-in\ncomponent registered in bin/harper.js actually has a matching key in\nstatic/defaultConfig.yaml, so componentLoader.ts's\n`if (!config[componentName]) continue;` can silently skip loading any\nfuture built-in the same way it did secretCustody. Verified this test\nfails with the pre-fix defaultConfig.yaml (missing secretCustody key)\nand passes with it restored.",
          "timestamp": "2026-07-10T20:42:20Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/c5850bde98a0fbb66ae55a8734761e7f5b49cd1f"
        },
        "date": 1783766753131,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10923.9,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 28269.19,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 23815.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 11814.33,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 8682.34,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3879.32,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "7f4e30a40cfda9e0c4adc24b09a8113897b59a08",
          "message": "chore: bump version to 5.2.0-alpha.3\n\nBump core submodule to latest main (31de6a3b).",
          "timestamp": "2026-07-11T22:57:01Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/7f4e30a40cfda9e0c4adc24b09a8113897b59a08"
        },
        "date": 1783853363602,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9434.5,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27756.35,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 23857.75,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10603.29,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 8527.26,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3894.18,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "7f4e30a40cfda9e0c4adc24b09a8113897b59a08",
          "message": "chore: bump version to 5.2.0-alpha.3\n\nBump core submodule to latest main (31de6a3b).",
          "timestamp": "2026-07-11T22:57:01Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/7f4e30a40cfda9e0c4adc24b09a8113897b59a08"
        },
        "date": 1783941826655,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10939.58,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27308.53,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22748.93,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10919.22,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 8953.1,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3259.92,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "3215f3357c9325eaf3062096eb39853452f4027d",
          "message": "fix: tighten engines.node to match re2's install-time requirement\n\nre2 (and its node-gyp source-build fallback) requires\n^22.22.2 || ^24.15.0 || >=26.0.0, narrower than the root package.json's\n^22.18.0 || >=24.0.0. Node 22.18.0-22.22.1 and 24.0.0-24.14.x satisfy\nthe old range but not re2's, so an install on one of those patch\nversions would warn/fail. Tighten the declared range to match.",
          "timestamp": "2026-07-14T01:24:10Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/3215f3357c9325eaf3062096eb39853452f4027d"
        },
        "date": 1784026731483,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9499.55,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25030.03,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 19539.35,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7709.29,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5852.38,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2471.22,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0b49587f56d4bf6fb55703c0818b47ee2af610cf",
          "message": "Constrain replication mesh when the system database is replicated (#572)\n\n* spike: directional hdb_nodes self-record to constrain mesh under system replication\n\nDerive a directional replicates object (sendsTo/receivesFrom, per-database) for a\nnode's own hdb_nodes record from its config routes instead of a blanket replicates:true.\nLets the system db replicate for discovery/config propagation while user-db connections\nstay on the configured topology, enforced by the existing #498 gates.\n\nIncludes two integration repros (3-tier chain; per-database opposite directions).\nValidated by hot-patching dist; see repro output in session.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>\n\n* Constrain replication mesh when the system database is replicated\n\nDerive a directional hdb_nodes self-record from a node's config routes\n(computeSelfReplicates) instead of a blanket replicates:true, so `system`\ncan replicate for discovery/config propagation without every aggregation\nnode opening direct connections to every discovered peer. The existing\n#498 gates consult the propagated directional record; opt-in, so nodes\nwith no directional routes keep legacy full-mesh.\n\n- computeSelfReplicates + getConfiguredRoutes extracted/module-scoped; opt-in\n  (only when >=1 directional route), explicit-none yields empty (not true).\n- ensureThisNode compares replicates structurally so config/deploy reloads refresh it.\n- setNode/addNodeBack derive the self-record the same way and drop the blanket\n  sends:true on directional peer records (was short-circuiting the allow-list).\n- mergeReconstructedNode preserves a peer's last-known directional replicates\n  through a transient decode miss (no topology widening).\n- Unit tests (computeSelfReplicates/mergeReconstructedNode); integration tests\n  for transitive 3-tier, per-db opposite directions, and excluded-peer churn.\n- DESIGN.md documents the mechanism and its boundaries.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* fix: guard non-array sendsTo/receivesFrom, fix lint\n\n- computeSelfReplicates: Array.isArray guard on rep.sendsTo/receivesFrom\n  instead of `|| []` — route config comes from YAML and isn't schema-\n  validated, so a misconfigured non-array value would throw in the\n  for...of and crash boot. Matches the existing guard in\n  routeEntriesIncludePeer. Per gemini-code-assist review on PR #572.\n- systemDbPerDbDirectionRepro.test.mjs: remove unused nodeM destructure\n  (lint failure).\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* fix: address PR #572 review (Chris Barber)\n\nTwo directional-routing regressions found in review:\n\n- knownNodes.ts scanNodesForSubscription: the reconstruct-merge guard was\n  `!node.url || node.shard === undefined`, but on an UNSHARDED cluster every\n  real decoded record has shard === undefined, so mergeReconstructedNode ran\n  over real records and reverted a freshly-decoded `replicates` to a stale\n  in-memory value during a copyApply base-copy reload (harper-pro#489) —\n  dropping user-db records for a peer that widened, over-connecting to one\n  that narrowed. Gate strictly on `!node.url`: a real record always has a\n  url, so only true reconstruct descriptors are merged.\n\n- replicationConnection.ts dynamic send-authority gate: used a strict\n  `sub.source === thisNode && sub.database === databaseName`. A\n  full-replication neighbor's directional self-record advertises\n  `receivesFrom: [{ source }]` with NO database (wildcard), so once a node\n  was opted-in, its full-replication neighbors' per-database subscriptions\n  were rejected (close 1008) whenever the sender fell to the dynamic gate.\n  Delegate to routeEntriesIncludePeer (absent source/database = wildcard),\n  matching the receive-side gate.\n\n- Adds an integration test driving an opted-in full-replication neighbor\n  through the dynamic send path.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: KrAIs <kris@harperdb.io>\nCo-authored-by: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-07-15T02:01:17Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/0b49587f56d4bf6fb55703c0818b47ee2af610cf"
        },
        "date": 1784112958322,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10439.8,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25506.44,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21708.5,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 8920.6,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 6508.33,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3236.35,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "730a862836c3eb6b398d16e8f87093715914ecea",
          "message": "feat: Sync Core (#586)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-15T15:01:47Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/730a862836c3eb6b398d16e8f87093715914ecea"
        },
        "date": 1784199879851,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10725.88,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25222.57,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21640.54,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 8630.68,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5742.09,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2802.87,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "6c539c3faed46451987a4468cae49f9b375e36a6",
          "message": "Release v5.2.0-alpha.6",
          "timestamp": "2026-07-17T00:34:03Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/6c539c3faed46451987a4468cae49f9b375e36a6"
        },
        "date": 1784285610176,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10036.14,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25168.75,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21681.73,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10301.98,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 8403.37,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3620.05,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "57047faf6419b0073d8d2149017e046a87191286",
          "message": "fix: rename replication log redaction from registryAuth to credentials (#583)\n\nCore PR harper#1797 reshapes deploy_component's credential field from\nregistryAuth to credentials. logRedaction.ts masked tokens by keying on\noperation.registryAuth, so after that rename the mask would silently stop\nmatching anything.\n\nCo-authored-by: Claude Sonnet <noreply@anthropic.com>",
          "timestamp": "2026-07-17T20:08:31Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/57047faf6419b0073d8d2149017e046a87191286"
        },
        "date": 1784371822624,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9929.18,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26475.69,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22060.6,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10535.85,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 7341.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3168.58,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "57047faf6419b0073d8d2149017e046a87191286",
          "message": "fix: rename replication log redaction from registryAuth to credentials (#583)\n\nCore PR harper#1797 reshapes deploy_component's credential field from\nregistryAuth to credentials. logRedaction.ts masked tokens by keying on\noperation.registryAuth, so after that rename the mask would silently stop\nmatching anything.\n\nCo-authored-by: Claude Sonnet <noreply@anthropic.com>",
          "timestamp": "2026-07-17T20:08:31Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/57047faf6419b0073d8d2149017e046a87191286"
        },
        "date": 1784458265711,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10495.26,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26839.74,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22635.53,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10265.68,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 8156.07,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3216.41,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "11297922f796269041e695279cc5c73db56c4283",
          "message": "feat: Sync Core (#595)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-20T08:12:40Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/11297922f796269041e695279cc5c73db56c4283"
        },
        "date": 1784546552358,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10078.02,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27475.53,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22855.62,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10216.91,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 6709.46,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3272.94,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "39afbc461fcd7c2ca5ed65a5de5c35319c1da30f",
          "message": "chore(deps): update all non-major dependencies",
          "timestamp": "2026-07-21T02:11:13Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/39afbc461fcd7c2ca5ed65a5de5c35319c1da30f"
        },
        "date": 1784631842220,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10732.88,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26290.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21245.78,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9814.67,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 8040.72,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3092.46,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "59b41f014d01ea692a520edce982928bc9f7e4bc",
          "message": "Release v5.2.0-beta.2",
          "timestamp": "2026-07-22T02:53:27Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/59b41f014d01ea692a520edce982928bc9f7e4bc"
        },
        "date": 1784718214910,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12285.55,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26343.69,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22635.42,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 11508.2,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 9271.5,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3290.39,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "64439476c7cc3e6c73ab612f04c0f0b820be4a91",
          "message": "build(core): pick up the replication resume-cursor blocking-write fix\n\nPoints the core submodule at the fix for the apply loop's resume-cursor\nwrite, which blocked the worker event loop for up to 101s under RocksDB\nwrite stall and got the subscription torn down by the sender's receive\nwatchdog.\n\nRefs #603\n\nCo-Authored-By: Claude Opus <noreply@anthropic.com>",
          "timestamp": "2026-07-21T17:37:19Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/64439476c7cc3e6c73ab612f04c0f0b820be4a91"
        },
        "date": 1784804903473,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12968.01,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26673.45,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21857.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10740.21,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 7278.8,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2353.84,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "86f2955e70031e19a793d2f6420acb7a384409cf",
          "message": "feat: Sync Core (#607)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-23T14:53:24Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/86f2955e70031e19a793d2f6420acb7a384409cf"
        },
        "date": 1784891218854,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10659.06,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26670.35,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22013.16,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 8922.99,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5747.3,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2133.83,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "86f2955e70031e19a793d2f6420acb7a384409cf",
          "message": "feat: Sync Core (#607)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-23T14:53:24Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/86f2955e70031e19a793d2f6420acb7a384409cf"
        },
        "date": 1784977101180,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10957.72,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26077.93,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12091.67,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7157.74,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5240.98,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2059.83,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "86f2955e70031e19a793d2f6420acb7a384409cf",
          "message": "feat: Sync Core (#607)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-23T14:53:24Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/86f2955e70031e19a793d2f6420acb7a384409cf"
        },
        "date": 1785063292617,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10719.65,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27921.06,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 23014.42,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10389.46,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 7791.82,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2710.59,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1aa440f8c89338e49e89a8468e536c862acb2bfe",
          "message": "feat: Sync Core (#610)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-27T04:30:32Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/1aa440f8c89338e49e89a8468e536c862acb2bfe"
        },
        "date": 1785151611558,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 13808.65,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27682.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22707.23,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 11119.46,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 6245.8,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2702.38,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "162fb5f496b34af9a96cb88ebf76d4b82b762d47",
          "message": "chore(deps): update pin digests (#620)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-27T17:49:10Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/162fb5f496b34af9a96cb88ebf76d4b82b762d47"
        },
        "date": 1785237127850,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 13920.81,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26840.75,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22324.68,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 11012.03,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5733.07,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2834.55,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "e01bc06e4eb4e91d4911d03d32d4821f38410bbd",
          "message": "fix(test): address review feedback on static redeploy regression anchor\n\n- ESM-safe fallback for import.meta.dirname (was CJS-only module.path)\n- Assign started cluster nodes by index (not push) so origin/replica\n  identity survives even if the two startHarper calls resolve out of\n  order, while still recording partially-started nodes for teardown\n- Guard test 3 against test 2 having failed before setting ctx.snapshots\n- Assert the replica's redeployed pages are actually 200 after its\n  restart, not just fetched and logged (restart:true test previously\n  proved nothing about the routes it claims to fix)\n- Move the suite to the top of the file, utility functions below\n  (function declarations hoist) per review feedback\n- Raise hook/test timeouts to clear the worst-case retry/poll budgets\n  used inside them, so a legitimately-slow cluster fails with the\n  helper's own descriptive error instead of a generic node:test timeout\n\nAddresses gemini-code-assist, claude, dawsontoth, and the pending\nself-review's feedback on #614.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-28T11:38:53Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e01bc06e4eb4e91d4911d03d32d4821f38410bbd"
        },
        "date": 1785323849883,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10588.1,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 21734.57,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16863.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7648.43,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4924.14,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2726.64,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "63e0e1c469b58d69cefd5c57c68c4d27e890c1ec",
          "message": "Release v5.2.0-beta.3",
          "timestamp": "2026-07-29T12:39:17Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/63e0e1c469b58d69cefd5c57c68c4d27e890c1ec"
        },
        "date": 1785409664566,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 14424.28,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25595.64,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22219.91,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10165.56,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5620.17,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2448.03,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "41d4401564f6a4b4134511ad21024a7793810de4",
          "message": "Release v5.2.0-beta.4",
          "timestamp": "2026-07-31T03:37:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/41d4401564f6a4b4134511ad21024a7793810de4"
        },
        "date": 1785496656238,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12038.2,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26861.26,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22064.04,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 11666.78,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 7747.49,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2376.19,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "57f28f9cb719fd79c7ee3bef6fe5ee229573baa9",
          "message": "Release v5.2.0",
          "timestamp": "2026-08-01T02:10:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/57f28f9cb719fd79c7ee3bef6fe5ee229573baa9"
        },
        "date": 1785581726084,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12129.99,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27428.7,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21954.92,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9667.72,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5414.63,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2667.92,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "57f28f9cb719fd79c7ee3bef6fe5ee229573baa9",
          "message": "Release v5.2.0",
          "timestamp": "2026-08-01T02:10:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/57f28f9cb719fd79c7ee3bef6fe5ee229573baa9"
        },
        "date": 1785668196754,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12754.57,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25746.77,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21926.61,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 11027.93,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5644.54,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2073.68,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "57f28f9cb719fd79c7ee3bef6fe5ee229573baa9",
          "message": "Release v5.2.0",
          "timestamp": "2026-08-01T02:10:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/57f28f9cb719fd79c7ee3bef6fe5ee229573baa9"
        },
        "date": 1785758085042,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 2962.81,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 7286.93,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 9115.69,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 4577.28,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3481.52,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1019.77,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24aca7f581b44690162e72b3c1d293d67087eebb",
          "message": "feat: Sync Core (#639)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-08-03T12:08:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/24aca7f581b44690162e72b3c1d293d67087eebb"
        },
        "date": 1785842427657,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12016.9,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25982.76,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 20248.78,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10147.22,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5169.2,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1989.95,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Nathan Heskew",
            "username": "heskew",
            "email": "nathan@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0042b84b8bea75314e41f9c9a68243c7aae86165",
          "message": "Merge pull request #625 from HarperFast/ci/bump-ai-review-prompts-224c2ad\n\nchore(ci): bump ai-review-prompts to 224c2ad (#80 week-of-07-20 calibration)",
          "timestamp": "2026-08-04T18:10:19Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/0042b84b8bea75314e41f9c9a68243c7aae86165"
        },
        "date": 1785928948939,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10498.31,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25305.68,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 20444.71,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6609.69,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4370.04,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1800.32,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "dcfd505bb675f0ddc6ac5ae5f66525c3959477b4",
          "message": "ci: fix retry.sh unbound-variable edge case, raise integration job budgets\n\nIndependent pre-push review found two issues:\n- retry.sh read $1 as the label before checking $#, so a zero-arg call\n  hit bash's \"unbound variable\" error under set -u instead of the\n  intended usage diagnostic. Check $# first.\n- run-integration-tests/run-cluster-tests kept their pre-existing\n  15-minute timeout even though each now runs two sequential retry.sh\n  calls that can burn up to 3 minutes of backoff apiece before\n  succeeding on the last attempt. Raise both to 25 minutes.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-30T16:00:42Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/dcfd505bb675f0ddc6ac5ae5f66525c3959477b4"
        },
        "date": 1786015687712,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10614.84,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 21138.93,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14347.11,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5104.76,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3791.3,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1473.54,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "31ffba8b650eec827dda8752e16cf92cdcc5583e",
          "message": "Clarify audit-tail churn test coverage\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>",
          "timestamp": "2026-08-06T19:24:43Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/31ffba8b650eec827dda8752e16cf92cdcc5583e"
        },
        "date": 1786099912463,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 11648.87,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25151.42,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 19811.29,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6024.04,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4221.71,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1558.97,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "2aed45a9628f407926a891d49d7c6dc08b47af43",
          "message": "Release v5.2.1",
          "timestamp": "2026-08-07T19:48:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/2aed45a9628f407926a891d49d7c6dc08b47af43"
        },
        "date": 1786185487201,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12558.87,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26158.56,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 19078.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6220.73,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4753.13,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1893.43,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "2aed45a9628f407926a891d49d7c6dc08b47af43",
          "message": "Release v5.2.1",
          "timestamp": "2026-08-07T19:48:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/2aed45a9628f407926a891d49d7c6dc08b47af43"
        },
        "date": 1786359677040,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 14220.45,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26371.84,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 20283.9,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6392.25,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4462.83,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1527.17,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "2aed45a9628f407926a891d49d7c6dc08b47af43",
          "message": "Release v5.2.1",
          "timestamp": "2026-08-07T19:48:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/2aed45a9628f407926a891d49d7c6dc08b47af43"
        },
        "date": 1786445319285,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12573.85,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25681.56,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 20744.37,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5827.19,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4805.1,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1716.02,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ea47bc7c9e4cdb783980150bc8c6cddfcb2dc5bb",
          "message": "chore(deps): update all non-major dependencies (#680)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-11T22:49:26Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ea47bc7c9e4cdb783980150bc8c6cddfcb2dc5bb"
        },
        "date": 1786532036570,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10334.92,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25808.25,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 18673.76,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6468.7,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4305.49,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1897.59,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "26f3c3dbf523b52a729e8d5fb142b1c5b87ac649",
          "message": "feat: Sync Core (#689)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-08-12T22:50:35Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/26f3c3dbf523b52a729e8d5fb142b1c5b87ac649"
        },
        "date": 1786618503575,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 15726.92,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 24092.99,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21631.18,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6037.86,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3927.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1737.19,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "550d224520e488cec6f8c7f8cf4f0ba41d47979e",
          "message": "Release v5.2.2",
          "timestamp": "2026-08-14T02:24:23Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/550d224520e488cec6f8c7f8cf4f0ba41d47979e"
        },
        "date": 1786704896872,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 11516.99,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26724.81,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21454.81,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6179.64,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3852.41,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1689.97,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "550d224520e488cec6f8c7f8cf4f0ba41d47979e",
          "message": "Release v5.2.2",
          "timestamp": "2026-08-14T02:24:23Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/550d224520e488cec6f8c7f8cf4f0ba41d47979e"
        },
        "date": 1786789852441,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 11068.34,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26070.24,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21685.36,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7451.77,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4950.91,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2111.4,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "550d224520e488cec6f8c7f8cf4f0ba41d47979e",
          "message": "Release v5.2.2",
          "timestamp": "2026-08-14T02:24:23Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/550d224520e488cec6f8c7f8cf4f0ba41d47979e"
        },
        "date": 1786876560008,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10232.22,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25103.22,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15152.42,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6113.67,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4929.51,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1787.34,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "540b353f55a1869347e37a02c01c98e951a7a17c",
          "message": "feat: Sync Core (#705)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-08-17T02:18:56Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/540b353f55a1869347e37a02c01c98e951a7a17c"
        },
        "date": 1786963123293,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12038.47,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26308.56,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 20029.34,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6770.21,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4929.83,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1964.21,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0e27cb2ae0f8f6e554459ef872e9bd0fb09d2fe9",
          "message": "Add companion-check workflow: coordinated PRs auto-merge once their harper companion lands (#704)\n\n* ci: companion-check gate for PRs dependent on companion PRs (e.g. harper core)\n\nAdds a workflow posting a companion-check commit status driven by\nDepends-on: markers in PR bodies, so a coordinated harper-pro PR can be\napproved and armed for auto-merge, then merge automatically once its\nharper companion lands. Merging such a PR fires the existing sync_core\nrepository_dispatch so the core pointer is re-pointed at harper main\npromptly instead of at the nightly run.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* ci: harden companion-check per cross-model review\n\nFail closed on unparseable markers, support repo#N shorthand, bound and\ndedupe refs, isolate per-dep/per-PR errors, restrict the cross-repo\ntoken to same-org refs, guard sweep/event races, and skip no-marker PRs\nin the cron sweep.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* ci: fail closed on partial markers, heal statuses in sweep, harden sync\n\nRound-2 review fixes matching the documentation-repo copy, plus\nharper-pro-specific ones: split the closed-event concurrency group so an\nedit to a merged PR cannot cancel a pending sync_core dispatch, drop the\ndead case variant in the normalize-core condition, and make Sync Core\nreset core's branch tracking to main so a merged core:set-branch\noverride cannot wedge the nightly or dispatched sync. Adds the\nself-contained node test harness for the embedded script.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* ci: run companion-check tests in runLinter; hedge not-found diagnostic\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* ci: definitive 404s fail closed; align normalize grammar; guard sync reset to main\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* test: stateful script-block extraction and per-scenario fetch isolation (review feedback)\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-18T02:44:53Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/0e27cb2ae0f8f6e554459ef872e9bd0fb09d2fe9"
        },
        "date": 1787049464748,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12719.26,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25847.03,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21427.14,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5797.15,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4524.35,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1592.46,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "23f3f46d5e252e63ed4116ff62f07b822ec72390",
          "message": "Release v5.2.3",
          "timestamp": "2026-08-19T02:09:53Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/23f3f46d5e252e63ed4116ff62f07b822ec72390"
        },
        "date": 1787135926560,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12740.5,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18403.15,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16555.78,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5888.32,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4065.22,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1769.13,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lavinia",
            "username": "ldt1996",
            "email": "lavinia@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "84403ffb6bf2b9da23afc9ff120fa636e15f4a1f",
          "message": "fix(replication): fail loud on oversized frame, with backoff escalation and copy-batch capping (#713)",
          "timestamp": "2026-08-20T04:09:06Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/84403ffb6bf2b9da23afc9ff120fa636e15f4a1f"
        },
        "date": 1787222419784,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9631.84,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 16731.05,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12725.61,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7376.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4479.88,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1689.83,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "bc55bf26a54a1e2cd7ba5204014f31e9551bad4a",
          "message": "Release v5.2.4",
          "timestamp": "2026-08-20T21:15:15Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/bc55bf26a54a1e2cd7ba5204014f31e9551bad4a"
        },
        "date": 1787308698068,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10346.87,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 19285.21,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14632.02,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6124.99,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4312.87,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1873.66,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2a193fab1840bbe9b11c8e6a43c471d6b72406d",
          "message": "Stabilize copy-gap cursor banking regression coverage (#739)\n\n* Stabilize copy-gap cursor banking regression\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Update copy-gap workflow guard after suite rename\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n---------\n\nCo-authored-by: GPT-5 Codex <noreply@openai.com>",
          "timestamp": "2026-08-21T22:01:39Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d2a193fab1840bbe9b11c8e6a43c471d6b72406d"
        },
        "date": 1787394818299,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10043.85,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26915.73,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21292.8,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7886.54,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5006.95,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1715.44,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2a193fab1840bbe9b11c8e6a43c471d6b72406d",
          "message": "Stabilize copy-gap cursor banking regression coverage (#739)\n\n* Stabilize copy-gap cursor banking regression\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Update copy-gap workflow guard after suite rename\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n---------\n\nCo-authored-by: GPT-5 Codex <noreply@openai.com>",
          "timestamp": "2026-08-21T22:01:39Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d2a193fab1840bbe9b11c8e6a43c471d6b72406d"
        },
        "date": 1787481015499,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 13279.96,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26731.59,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22128.65,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7178.41,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5008.03,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2259.4,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2a193fab1840bbe9b11c8e6a43c471d6b72406d",
          "message": "Stabilize copy-gap cursor banking regression coverage (#739)\n\n* Stabilize copy-gap cursor banking regression\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Update copy-gap workflow guard after suite rename\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n---------\n\nCo-authored-by: GPT-5 Codex <noreply@openai.com>",
          "timestamp": "2026-08-21T22:01:39Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d2a193fab1840bbe9b11c8e6a43c471d6b72406d"
        },
        "date": 1787568013305,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10834.78,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27548.57,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21947.16,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 8335.43,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5400.37,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2343.38,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "045370ca2fab6f2ae46874b3992ad7d81a3267f9",
          "message": "Release v5.2.5",
          "timestamp": "2026-08-25T05:23:38Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/045370ca2fab6f2ae46874b3992ad7d81a3267f9"
        },
        "date": 1787654292494,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 13222.94,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26021.23,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16104.73,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 8898.09,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3895.32,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2027.52,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "546ec7bcc37f58a56cc430966cdf59736d37f9bb",
          "message": "feat: Sync Core (#765)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-08-25T23:32:10Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/546ec7bcc37f58a56cc430966cdf59736d37f9bb"
        },
        "date": 1787741045184,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10078.99,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25942.01,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 20336.64,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6632.39,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3463.66,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1821.61,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fe108481ad21103b4b2dffbe41c357d9e204b656",
          "message": "Route dependency-manifest reviews to a single code owner (#758)\n\n* Route dependency-manifest reviews to a single code owner\n\nGitHub auto-requests @HarperFast/developers when a PR is opened, so a\ndependency bump lands in every team member's review queue for a lockfile\ndiff. Scope package.json and package-lock.json to one owner; the last\nmatching pattern wins, so everything else still routes to the team.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Anchor dependency CODEOWNERS patterns\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>\nCo-authored-by: GPT-5 Codex <noreply@openai.com>",
          "timestamp": "2026-08-26T11:57:10Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/fe108481ad21103b4b2dffbe41c357d9e204b656"
        },
        "date": 1787839034378,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12588.96,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 27069.89,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21496.69,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7070.18,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5077.14,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2476.54,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Nathan Heskew",
            "username": "heskew",
            "email": "nathan@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d792a44a51ed09ca5b888065d709e4e846f040dd",
          "message": "ci: adopt ai-review-prompts fleet defaults and new review lenses (#766)\n\n* ci: adopt ai-review-prompts fleet defaults and new review lenses\n\nBump every ai-review-prompts pin to 4632c5d: claude-sonnet-5 model,\n--effort xhigh, 96-turn review budget (issue-to-pr 100), 30m timeouts\n(#89), the sibling-implementations and cannot-fail-test lenses (#88),\nand the week-of-08-10/08-17 calibration prompt edits (#85/#87).\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n* ci: adopt ai-review-prompts #90 cost gates (pin be549ad) + ready_for_review trigger\n\nDraft PRs skip review until flipped ready (label still opts one in),\nmechanical diffs skip pre-run, reasoning effort scales with diff size\n(60/high, 1500/xhigh, else max), synchronize runs debounce 120s.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n* ci: admit ready_for_review on label-opted PRs in opt-in mode\n\nkriszyp review finding on the pin-bump PR: with *_ALWAYS_ON unset, the\ncaller gate admitted only labeled events, so a PR opted in by label\nwhile draft never resumed review when flipped ready — the event died at\nthe caller gate. Admit ready_for_review when the opt-in label is still\npresent.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n* ci: keep ineligible runs out of the review concurrency group\n\nkriszyp review finding: workflow-level cancel-in-progress fires before\njob if:, so in opt-in mode an ineligible event (a push, or a ready-flip\nwithout the opt-in label) cancels an in-flight label-triggered review\nand then skips — silently losing the requested review. Ineligible runs\nnow take a unique run_id group and can never cancel an eligible one;\neligible runs keep cancelling each other (the debounce contract).\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n* ci: only the provider's own label makes a labeled run eligible\n\nReview finding (Codex + kriszyp, independently): the eligibility\npredicate admitted every labeled event, so in opt-in mode an unrelated\nlabel applied mid-review joined the eligible concurrency group,\ncancelled the running review, and the replacement then failed the\nreusable's exact-label gate — no completed review. The same\nunrelated-label cancellation existed in always-on mode before this\nseries (any labeled event shared the group and authorize then skipped).\n\nThe labeled branch now requires the provider's own label, in both the\nconcurrency predicate and the review job gate, and unrelated-label\nevents are ineligible in both modes.\n\nEvent matrix (opt-in / always-on):\n- labeled(provider label): eligible / eligible — supersedes in-flight\n- labeled(other): ineligible / ineligible (was: cancelled + no review)\n- synchronize: ineligible / eligible\n- ready_for_review + label: eligible / eligible\n- ready_for_review, no label: ineligible / eligible\n- opened, reopened: ineligible / eligible\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n* ci: ready_for_review runs review but never cancels\n\nkriszyp follow-up finding: the label-opted ready_for_review event sat\nin the shared eligible concurrency group, so on a bot-authored PR it\ncould cancel the trusted labeler's in-flight review and then be\nrejected by author-based authorization — no completed review. The\ncancelling set (concurrency predicate) now excludes ready_for_review;\nthe running set (job gate) keeps it, so trusted-author ready-flips\nstill review, without the power to cancel. Revisit if the reusable\ngains persisted-label authorization.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n* ci: exclude ready_for_review from the always-on cancelling arm\n\nCodex follow-up on the ready-noncancelling fix: ready_for_review is a\nnon-labeled event, so the ALWAYS_ON arm of the concurrency predicate\nstill placed it in the shared cancelling group in always-on mode — a\nlabel-opted bot PR's ready-flip could cancel the labeler's in-flight\nreview and then fail author-based authorization. The cancelling set now\nexcludes ready_for_review in BOTH modes; the job gates are unchanged\n(ready-flips run review, in their own run_id group).\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n---------\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-27T17:16:53Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d792a44a51ed09ca5b888065d709e4e846f040dd"
        },
        "date": 1787916378465,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9959.86,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 24362.46,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 17521.59,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6949.1,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4565.55,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2339.76,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kyle Bernhardy",
            "username": "kylebernhardy",
            "email": "kyle@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cc5f7cf848bf34fe90bb9b1a0b2f33c0ac09b542",
          "message": "Prevent full-copy integration tests from leaking nodes (#778)\n\n* Always stop full-copy test nodes\n\n* Guard partial full-copy test starts",
          "timestamp": "2026-08-28T22:14:16Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cc5f7cf848bf34fe90bb9b1a0b2f33c0ac09b542"
        },
        "date": 1787989689337,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12877.77,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25663.35,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 20765.89,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9413.17,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 6192.6,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2391.04,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kyle Bernhardy",
            "username": "kylebernhardy",
            "email": "kyle@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cc5f7cf848bf34fe90bb9b1a0b2f33c0ac09b542",
          "message": "Prevent full-copy integration tests from leaking nodes (#778)\n\n* Always stop full-copy test nodes\n\n* Guard partial full-copy test starts",
          "timestamp": "2026-08-28T22:14:16Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cc5f7cf848bf34fe90bb9b1a0b2f33c0ac09b542"
        },
        "date": 1788076208944,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 13346.52,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26168.4,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 18037.32,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9132.56,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4815.97,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2452.1,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kyle Bernhardy",
            "username": "kylebernhardy",
            "email": "kyle@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cc5f7cf848bf34fe90bb9b1a0b2f33c0ac09b542",
          "message": "Prevent full-copy integration tests from leaking nodes (#778)\n\n* Always stop full-copy test nodes\n\n* Guard partial full-copy test starts",
          "timestamp": "2026-08-28T22:14:16Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cc5f7cf848bf34fe90bb9b1a0b2f33c0ac09b542"
        },
        "date": 1788163157995,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 13955.74,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26586.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21597.54,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9641.54,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 6497.27,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2505.47,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "kriszyp",
            "username": "kriszyp",
            "email": "34054+kriszyp@users.noreply.github.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "b15fceb459203063dcc013a7de2f79e372d60cc9",
          "message": "feat: Sync Core",
          "timestamp": "2026-08-31T07:25:48Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b15fceb459203063dcc013a7de2f79e372d60cc9"
        },
        "date": 1788249301859,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12199.71,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26363.17,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22919.13,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 8999.8,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4871.03,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2465.48,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e506fcb4253dc123ffc6ef50168fbaa35d462094",
          "message": "Automerge workflow actions only, gate the rest (#702)\n\n* chore(renovate): automerge workflow actions only, gate the rest\n\nAutomerge is scoped to the github-actions manager because PR CI runs the\nworkflows. No PR-triggered job builds Dockerfile, Dockerfile-gpu or\nDockerfile-openshift, so a repo-wide automerge would have landed base-image\nbumps — including the fully-pinned nvidia/cuda runtime — on a suite that never\ncompiled the image.\n\nMajors, 0.x minors, and the load-bearing dependency list never automerge, in\nstep with harper's policy. rocksdb-js is disabled outright; its own release\nworkflow proposes it.\n\nThe root manifest stays disabled (those follow core), but matchFileNames is\nexact-path, so nested manifests under integrationTests/ remain managed — the\ndescription now says root manifest rather than implying all npm dependencies.\nmatchFiles was the removed spelling and worked only through Renovate's\nconfig-migration shim.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Gate Renovate automerge on exercised workflows\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Separate tested action updates from release workflows\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Align Renovate automerge with required checks\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Clarify Renovate gate ownership\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Remove unit workflow from Renovate automerge\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>\nCo-authored-by: GPT-5 Codex <noreply@openai.com>",
          "timestamp": "2026-09-01T19:12:37Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e506fcb4253dc123ffc6ef50168fbaa35d462094"
        },
        "date": 1788335684448,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 11396.33,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26576.69,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 22457.31,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9732.97,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5038.3,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2310.64,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "72f1a6047180e77f118f39ce238e909e045a688d",
          "message": "feat: Sync Core (#808)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-03T07:27:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/72f1a6047180e77f118f39ce238e909e045a688d"
        },
        "date": 1788422756323,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 8680.91,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 16697.84,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12502.15,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5022.5,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3337.06,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1581.85,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6910ca55ac61b92c3292cadf62162e3095991560",
          "message": "feat: Sync Core (#811)\n\nCo-authored-by: harperfastaibot[bot] <280766738+harperfastaibot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-04T04:45:13Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/6910ca55ac61b92c3292cadf62162e3095991560"
        },
        "date": 1788509404149,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7296.36,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17866.09,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 8426.64,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 4410.97,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3375.11,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1435.98,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "52be6e3ea10ba22b3b1950104f5240a3aa233ab3",
          "message": "feat: Sync Core (#816)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-04T16:21:28Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/52be6e3ea10ba22b3b1950104f5240a3aa233ab3"
        },
        "date": 1788595287934,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 8411.46,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18269.95,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13991.28,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 4620.76,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3537.2,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1638.63,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "52be6e3ea10ba22b3b1950104f5240a3aa233ab3",
          "message": "feat: Sync Core (#816)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-04T16:21:28Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/52be6e3ea10ba22b3b1950104f5240a3aa233ab3"
        },
        "date": 1788681618802,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7982.87,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18178.26,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13822.81,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5270.79,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3801,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1646.53,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "52be6e3ea10ba22b3b1950104f5240a3aa233ab3",
          "message": "feat: Sync Core (#816)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-04T16:21:28Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/52be6e3ea10ba22b3b1950104f5240a3aa233ab3"
        },
        "date": 1788768723791,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7648.66,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18643.6,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13500.93,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5193.9,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3822.76,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1670.27,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "59e000f478fbcf575f4bb0ce7acd0355f3c987d1",
          "message": "Preserve origin record versions and transaction-log keys during replication (#812)\n\n* Apply the origin's record version and key it at the origin's log key on receive\n\nA replication frame carries two clocks and the receiver now adopts them\nseparately. The leading float64 is the origin's log key — the batch key its\nentries occupy in the origin's own transaction log — and the forwarded audit\nbytes carry the record's own version, which a cache fill sets from the source's\nlastModified rather than from its commit.\n\nThe receiver used to skip that header and put the entry's version on the apply\nevent as the transaction timestamp, so a peer filed the origin's write in its\ncopy of the origin's log at the source's clock. Leaf state looked right; a third\nnode resuming through that peer read cursors in a domain the relay's log no\nlonger used, and the receive-path resume cursor and the received-version\nwatermark were maxima over record versions rather than log positions.\n\nThe apply event now carries `timestamp` from the frame's log key and `version`\nfrom the entry, the sender frames transactions by the same log key, and both\nreceive-path cursors move with it. The frame key is validated before it can\nreach setTimestamp, a durable cursor or a status field: a value that is not a\nrepresentable date — including the sentinel a body too short to hold its own\nheader yields — closes the connection and leaves every cursor where it was.\n\nRefs #790\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01WMMWWeFsqFuKduJHNMP6ZY\n\n* Use txnLogKey for replicated log positions\n\n* Preserve RocksDB dual-clock audit heads\n\n* Keep copy replay in the log-key domain\n\n* Preserve LMDB subscription cursors\n\n* Update core dual-clock audit ref handling\n\n* Fail closed on invalid replication clocks\n\n* Update reviewed core dual-clock head\n\n* Update core after main rebase\n\n* Handle retained and expired dual-clock copy heads\n\n* Update core dual-clock identity handling\n\n* Distinguish expired copy heads from read failures\n\n* Update core origin-aware history handling\n\n* Update core after final main rebase\n\n* Update core dual-clock audit handling\n\n* Update core after formatting\n\n* Match copied audit heads by origin\n\n* Pin origin-aware audit head resolution\n\n---------\n\nCo-authored-by: Kris Zyp <kris@harperdb.io>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-07T12:51:51Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/59e000f478fbcf575f4bb0ce7acd0355f3c987d1"
        },
        "date": 1788854061438,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12067.83,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25601.33,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 19157.72,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 10396.88,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5356.02,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2124.72,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "54f49704c693c8d8f1116c78192e505c103c1d9f",
          "message": "Make `npm run build` exit 0 by declaring the types the code already depends on (#818)\n\n* build: make `npm run build` exit 0 (type-only)\n\n`tsc --project tsconfig.json` exited 2 on a clean checkout of main with 31 errors while\nstill emitting a complete dist/, so the build's exit code was not a usable success signal.\nThree families, all declaration gaps rather than code defects:\n\n- 17 TS2339 on the `ws` library's private `_socket`, which replication's keep-alive\n  watchdog and blob-send backpressure both read. Declared once as a replication-scoped\n  `ReplicationWebSocket = WebSocket & { _socket: Socket | null }` applied at the four\n  transport ingress boundaries, so all 17 reads type without per-site casts. (A\n  `declare module 'ws'` augmentation does not work: @types/ws exports the class via\n  `export =`, so the imported type is the class instance type, which an interface\n  augmentation cannot merge into.)\n- 4 TS2339 on `error.code` / `error.isHandled` in the socket 'error' handler, fixed by\n  annotating that one listener parameter.\n- 9 TS2345/TS2365 in analytics/profile.ts, where pprof-format declares sample fields as\n  `number | bigint`; asserted `as number`, the idiom the same function already uses.\n- 1 TS2550 for `Promise.withResolvers` in pinned core code; harper-pro's tsconfig had no\n  `lib`, so it defaulted to ES2022. Mirrors core/tsconfig.json's list, which already\n  carries ES2024.Promise for this exact call. `target` is unchanged.\n\nAlso adds a unit test pinning the `ws` internals the new type declares, and declares\n@types/ws directly (production code imports `ws`, but its types arrived transitively\nthrough the dev-only `mqtt`).\n\nZero runtime change: all 1033 emitted dist/ files are byte-identical to the pre-change\nbuild except the two touched sources' .js.map, whose mappings shift because erased\n`as`/annotation syntax moves source columns.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n* fix: address pre-push review findings\n\n- record the @types/ws root edge in package-lock.json (npm install --package-lock-only);\n  it resolved to the hoisted transitive copy, so package.json claimed a dependency the\n  lockfile's root entry did not\n- bound the ws contract test's socket waits: .mocharc.json sets timeout: 0, so a bind or\n  connect failure would have hung the whole unit suite instead of failing this file\n- correct the tsconfig comment (the lib list is TypeScript's default for target ES2022\n  plus ES2024.Promise, which is the reviewable fact; \"mirrors core\" is not) and the\n  test's header and one case title\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n* test: drop the ws contract test's settled-wait listeners\n\nonceOrFail left its 'error' listener attached after a successful wait, so a later socket\nfailure resolved into a no-op reject instead of surfacing.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n* refactor: keep ReplicationWebSocket file-local\n\nNothing outside replicationConnection.ts names the type, and an exported type under\nTypeStrip is a footgun: a value-shaped `import { ReplicationWebSocket }` typechecks but\nsurvives stripping and fails at runtime.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n* docs: name the functions instead of line numbers in the ws contract test header\n\nHead-side line numbers in replicationConnection.ts rot on its next edit.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n* docs: correct the ws contract test header's non-optional-read claim\n\n`sendAuditRecord`'s backpressure wait is not the only non-optional `_socket` read; the\nopen handlers' `unref()` are too.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n* test: guard the ws contract test's server close\n\nIf `before` fails before the server is constructed, an unguarded close() throws a\nTypeError over the real failure.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-09T03:56:48Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/54f49704c693c8d8f1116c78192e505c103c1d9f"
        },
        "date": 1788940280014,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 11523.7,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25829.65,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16141.25,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9328.17,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 7498.78,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2829.63,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "b21ee470ba810c7b523364132ece1970646d4133",
          "message": "Release v5.3.0-alpha.1",
          "timestamp": "2026-09-09T19:35:30Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b21ee470ba810c7b523364132ece1970646d4133"
        },
        "date": 1789026716974,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 11908.61,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 26445.3,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 20018.1,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9970.84,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5652.5,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2654.61,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "056ecfd0130fa94226da45813e66825ddb745452",
          "message": "feat: Sync Core (#833)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-10T17:03:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/056ecfd0130fa94226da45813e66825ddb745452"
        },
        "date": 1789113088796,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 11608.63,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25742.13,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 21481.96,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9881.93,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5359.4,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2909.44,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "62c281155f8728b772d3628428c0f5cdb7c0c673",
          "message": "Run harper-pro's review-coverage check in enforce mode (#827)\n\n* Enforce cross-model review coverage on AI-authored PRs\n\nharper-pro had no review-coverage check at all, so the two-cross-model-review\npolicy was only visible on harper. Pin harper's public copy of the action by\nsha and run it in enforce mode.\n\nCoverage only: format_mode stays off, so this reports and gates the\n`Review-Coverage:` footer without also gating description structure.\n\nRuns on pull_request_target with a base-ref action pin, so a PR cannot edit the\ncheck that gates it; nothing from the PR is executed.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Keep the review-coverage check's published context and Renovate marker intact\n\nThe enforce flip rewrote this file's header and dropped two things harper-pro's\nmain has carried since #706: the job's `name:`, which is the published check\ncontext (`review-coverage` — without it the context becomes the job id,\n`coverage`), and the pin's trailing `# main` comment. Renovate's github-actions\nmanager takes the tracked ref from that comment and needs a single bare token,\nso the prose that replaced it left the pin as an unversioned reference: never\ntracked, never bumped. Both are restored.\n\nThe header keeps the new no-checkout invariant and states what the check\nactually validates, which the flip had replaced with Actions mechanics, and\nrecords why `edited` belongs in the trigger list.\n\nMerge ordering against HarperFast/harper#2552 moves to a `Depends-on:` marker in\nthe PR body, which holds the required `companion-check` status pending until the\ncompanion merges, rather than to a pin comment nothing enforces.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-11T22:01:06Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/62c281155f8728b772d3628428c0f5cdb7c0c673"
        },
        "date": 1789199258596,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 13905.23,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25849.65,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 20418.05,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9119.93,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 6001.63,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 3015.24,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "62c281155f8728b772d3628428c0f5cdb7c0c673",
          "message": "Run harper-pro's review-coverage check in enforce mode (#827)\n\n* Enforce cross-model review coverage on AI-authored PRs\n\nharper-pro had no review-coverage check at all, so the two-cross-model-review\npolicy was only visible on harper. Pin harper's public copy of the action by\nsha and run it in enforce mode.\n\nCoverage only: format_mode stays off, so this reports and gates the\n`Review-Coverage:` footer without also gating description structure.\n\nRuns on pull_request_target with a base-ref action pin, so a PR cannot edit the\ncheck that gates it; nothing from the PR is executed.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Keep the review-coverage check's published context and Renovate marker intact\n\nThe enforce flip rewrote this file's header and dropped two things harper-pro's\nmain has carried since #706: the job's `name:`, which is the published check\ncontext (`review-coverage` — without it the context becomes the job id,\n`coverage`), and the pin's trailing `# main` comment. Renovate's github-actions\nmanager takes the tracked ref from that comment and needs a single bare token,\nso the prose that replaced it left the pin as an unversioned reference: never\ntracked, never bumped. Both are restored.\n\nThe header keeps the new no-checkout invariant and states what the check\nactually validates, which the flip had replaced with Actions mechanics, and\nrecords why `edited` belongs in the trigger list.\n\nMerge ordering against HarperFast/harper#2552 moves to a `Depends-on:` marker in\nthe PR body, which holds the required `companion-check` status pending until the\ncompanion merges, rather than to a pin comment nothing enforces.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-11T22:01:06Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/62c281155f8728b772d3628428c0f5cdb7c0c673"
        },
        "date": 1789286155286,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10385.34,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 23785.34,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 17843.23,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6246.86,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3919.73,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2251.06,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "kriszyp",
            "username": "kriszyp",
            "email": "34054+kriszyp@users.noreply.github.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "f745f11fef631725841e24414e48363043259a9a",
          "message": "feat: Sync Core",
          "timestamp": "2026-09-13T07:17:42Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/f745f11fef631725841e24414e48363043259a9a"
        },
        "date": 1789373506051,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9307.6,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 22392.95,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 17000.74,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5330.62,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4400.24,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1985.74,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b03baa41b1ff75dc004770688b0582777fee3c15",
          "message": "Anchor the replication shared-status buffer so it survives its owning worker (#845)\n\n* Anchor the replication shared-status buffer so it survives its owning worker\n\ngetUserSharedBuffer frees its backing allocation once every ArrayBuffer view of\nit is garbage collected. The per-(database, peer) replication status buffer was\nread transiently everywhere on the main thread, so the owning HTTP worker held\nthe only durable view — the thread whose death the W1 connection truth\n(harper-pro#431) exists to survive. When that worker exited, the main thread\nstamped WORKER_EXIT_ERROR_CODE into a buffer nothing retained and dropped its\nview; the next GC freed it, and the next resolution returned a fresh zeroed\nbuffer. cluster_status then reported the link with no lastConnectionError and a\nzero receive watermark, back-pressure ratio, blob-failure count and recovery-fire\ncounters.\n\nThe main thread now anchors the buffer on the subscription entry, so the\nallocation's lifetime is the membership's: acquired at entry creation before the\nsubscribe is dispatched (so no worker can be its only resolver), topped up by\nreconcileWorkers for an entry created before its database had an audit store,\ncarried across a dead-owner reassignment rather than re-resolved, and released\nwith the entry.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Re-anchor every reconcile tick, and stop the retention test failing on GC timing\n\nReview follow-ups:\n- The reconcile now assigns entry.sharedStatus unconditionally. connectionReplicationMap\n  is keyed by URL, so a renamed peer (existingEntry.nodes is replaced in place) or a\n  dropped-and-recreated database resolves a different buffer; anchoring only when absent\n  left the entry pinning a dead allocation while the live buffer had only the worker's\n  view. The view is allocated on that line either way, so this costs nothing.\n- The unit test observes the unanchored drop over several collection rounds and skips\n  rather than fails when V8 keeps the temporary alive, and covers database separation as\n  well as peer separation. Its header records that the freeing behavior is RocksDB's;\n  LMDB keeps user shared buffers on the env for its lifetime.\n- Trimmed the added comments back to the invariants.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Anchor on the existing-entry path too, and prefer a fresh resolve over the carried one\n\nTwo gaps the previous round left:\n\n- A subscription created for a database that is not local yet (the leader/clone\n  bootstrap at onDatabase) anchored nothing, so the worker that receives DB_SCHEMA and\n  creates the audit store became the buffer's only holder until the next 5s reconcile\n  tick. A worker death in that window freed the allocation, and stampWorkerExitDown then\n  declined to stamp the re-minted buffer because its state no longer reads CONNECTED —\n  losing the exit code as well as the watermark cloneNode/syncMonitor reads for copy\n  completion and its stall deadline. onDatabase now anchors on the existing-entry path,\n  which runs again as soon as the table appears.\n- The dead-owner reassignment preferred the carried anchor over a fresh resolve, so a\n  peer renamed while its worker was down anchored the old name's buffer. The carried\n  reference is now the fallback: it still keeps the outgoing allocation alive across the\n  gap, while the resolve decides which buffer the entry owns.\n\nAlso scopes the unit test's --expose_gc flag back off after capturing the collector, so\nthe rest of the mocha process is unaffected.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Trim the added comments to the contract they state\n\nThird review round's remaining item. Keeps the one non-obvious fact per site — the\nengine frees a user shared buffer when its last view goes, so the field is what keeps\nit — and drops the narration of the statements below it.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Stop the acquisition comment claiming a guarantee the code does not make\n\nThe comment said the worker is never the sole holder; it is, for a database the main\nthread cannot see yet. Names that case instead.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-15T03:49:32Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b03baa41b1ff75dc004770688b0582777fee3c15"
        },
        "date": 1789458949665,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10765.71,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25143.96,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13443.7,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6849.29,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4894.37,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2665.8,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e78ae4f580307a59a4bb2e87a2130acd0840da32",
          "message": "feat: Sync Core (#851)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-16T07:26:12Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e78ae4f580307a59a4bb2e87a2130acd0840da32"
        },
        "date": 1789545366880,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 12058.9,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 22170.8,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 19000.25,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6790.23,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5293.29,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2417.26,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dda51e0f72653a19cc2ab898fffc48edf43cf3a7",
          "message": "feat: Sync Core (#864)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-17T07:26:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/dda51e0f72653a19cc2ab898fffc48edf43cf3a7"
        },
        "date": 1789632019266,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7027.81,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 15900.56,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14064.22,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6124.12,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4079.78,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2354.95,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "98db28bd95246262df4b0b36aa1e6d355992f70a",
          "message": "feat: Sync Core (#867)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-18T07:25:28Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/98db28bd95246262df4b0b36aa1e6d355992f70a"
        },
        "date": 1789718223297,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6942.89,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14991.94,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13181.67,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7559.59,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5498.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2286.19,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8b570b7db8958a54ac1ccc5de156782fe58ecde5",
          "message": "feat: Sync Core (#873)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-19T07:22:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/8b570b7db8958a54ac1ccc5de156782fe58ecde5"
        },
        "date": 1789804560459,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7733.78,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 15050.2,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13257.43,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6395.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4411.95,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2266.43,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0265e8cfe333eddf547f2398bad859d87c7742f3",
          "message": "feat: Sync Core (#877)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-20T07:23:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/0265e8cfe333eddf547f2398bad859d87c7742f3"
        },
        "date": 1789890955574,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7401.07,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 15226.33,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13466.86,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6836.99,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4569.55,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2218.47,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ada41726ad767f870445e292e31af69ecfd5814e",
          "message": "feat: Sync Core (#880)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-21T07:35:27Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ada41726ad767f870445e292e31af69ecfd5814e"
        },
        "date": 1789978120010,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6270.27,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17260.06,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15585.49,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7690.06,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4826.62,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2218.93,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e98500b549b5ad377dda65ad65478a19fc98b370",
          "message": "feat: Sync Core (#892)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-22T07:26:06Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e98500b549b5ad377dda65ad65478a19fc98b370"
        },
        "date": 1790063929514,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7988.24,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18001.23,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12970.41,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6714.46,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4703.61,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2437.34,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cc99c865a5e4a5897a3b00de431ddfd4c8f08ade",
          "message": "feat: Sync Core (#896)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-23T07:26:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cc99c865a5e4a5897a3b00de431ddfd4c8f08ade"
        },
        "date": 1790150346884,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7054.77,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17663.34,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15756.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7786.65,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5397.41,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2292.22,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6eaefe5b7a9e8991e6531f0c03f3d7a1224fccd5",
          "message": "feat: Sync Core (#900)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-24T07:26:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/6eaefe5b7a9e8991e6531f0c03f3d7a1224fccd5"
        },
        "date": 1790236760287,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7739.44,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 15265.63,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13314.86,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6991.92,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4609.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2584.39,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e81a8dee9357db8d27b0d2b0b582d1bc95663a95",
          "message": "feat: Sync Core (#905)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-25T07:27:42Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e81a8dee9357db8d27b0d2b0b582d1bc95663a95"
        },
        "date": 1790323240138,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6340.07,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 12695.43,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13115.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6592.15,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4864.65,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2578.58,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5bcdccae84747c9093f3bd8caf1fb4066bc64971",
          "message": "Fail an unanswered replicated operation instead of waiting forever, and stop forwarding the user's refresh token (#915)\n\n* fix(replication): settle every peer of a replicated operation, and stop forwarding hdb_user\n\nA replicated deploy_component whose peer never answered held the origin's\noperation, its deployment row and its own restart until the peer was\nrestarted, and nothing was logged at the default level.\n\nsendOperationToNode now settles through one deadline that runs from\nbefore the connection opens, and rejects when the connection closes\nbefore an answer, saying the operation's outcome there is unknown. It\nsettles through the session's promise with then() rather than adopting\nit, which had left its own deadline dead once the socket opened.\nreplicateOperation forwards a caller's timeoutMs (core passes one for\ndeploys) and warns for every failed peer with only the operation name,\nnode and reason. A peer whose answer is ready after its connection closed\nwarns instead of dropping it silently.\n\nThe forwarded operation no longer carries the sender's hdb_user: the\nreceiver replaces it with the connection's node identity, so the user\nrecord and its refresh_token were only ever logged at debug on both\nends. redactOperationForLog masks it for older senders and now covers\nevery field core's operation log drops.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Let an answer read with the connection's close win over the close\n\nThe close listener rejected synchronously, ahead of the microtask that\nsettles an answer read in the same turn, so a peer that answered and\nclosed at once was recorded as not answering. The close now rejects\nafter the turn's microtasks.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Pin the timer-range clamp with a test; trim test headers to what they cover\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Give the sendOperationToNode tests their own sinon sandbox\n\nRestoring the default sandbox replays fakes other files left on it.\nreceiveWatchdog.test.mjs spies on the fake setTimeout and restores that\nspy directly, so a later default-sandbox restore reinstalls the dead fake\nglobally and every later real timer in the run never fires.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Guard the operation-answer paths against a request that is not an object\n\nReview feedback: a malformed OPERATION_REQUEST whose body is not an object\nthrew again from its own error answer and closed the connection, and the\nundelivered-answer warn read request.operation unguarded.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Pin the malformed OPERATION_REQUEST answer with a test; name the undelivered one\n\nReview feedback: a body that is not an object is answered with an error and\nthe connection stays open, and an answer ready after the close is dropped\nwithout a throw. Both cases closed the connection with 1011 before ac30a8a.\nThe undelivered-answer warn now reads \"An operation\" rather than \"undefined\"\nwhen the request had no operation name.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Keep an already-started node reachable for teardown if the second fails to start\n\nReview feedback: ctx.nodes was assigned only after both nodes started, so a\nsecond startHarper that threw left the first running with nothing to stop it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-25T22:42:59Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/5bcdccae84747c9093f3bd8caf1fb4066bc64971"
        },
        "date": 1790409256367,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6921.13,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17563.91,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14752.24,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7149.01,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5187.56,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2483.49,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6f3ee94349e6c96a0dca4b61a146e5d17fe68a83",
          "message": "feat: Sync Core (#923)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-27T07:24:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/6f3ee94349e6c96a0dca4b61a146e5d17fe68a83"
        },
        "date": 1790495782894,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6453.08,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 15217.38,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12897.89,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7605.07,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5053.76,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2536.23,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cb9b1cdff0e4e5e6ea00f8d6ddcad3bb9496286b",
          "message": "feat: Sync Core (#934)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-28T07:42:13Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cb9b1cdff0e4e5e6ea00f8d6ddcad3bb9496286b"
        },
        "date": 1790583051565,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10659.73,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 24117.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 17176.57,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9641.9,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5982.61,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2698.6,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ba08fc06d9de81392d3208d6a51fc71371ef9386",
          "message": "feat: Sync Core (#941)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-29T07:30:47Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ba08fc06d9de81392d3208d6a51fc71371ef9386"
        },
        "date": 1790668970929,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 10708.65,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 24885.62,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 17013.51,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 9926.4,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5686.35,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2304.28,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b86f72d662b4d043825d13bc358f9b432964cf23",
          "message": "feat: Sync Core (#951)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-30T07:31:46Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b86f72d662b4d043825d13bc358f9b432964cf23"
        },
        "date": 1790755660811,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6349.64,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 16114.79,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14389.33,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7261.05,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5299.62,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2421.17,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cc5fe345653b1782077833d7e5ba7837ad32fd5e",
          "message": "feat: Sync Core (#953)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-01T07:33:19Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cc5fe345653b1782077833d7e5ba7837ad32fd5e"
        },
        "date": 1790842045708,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6628.84,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17372.41,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14053.26,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7278.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5206.5,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2529.66,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "18571e81c52c500fc6c3136b8a2ecb6f82834a33",
          "message": "feat: Sync Core (#962)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-02T07:30:15Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/18571e81c52c500fc6c3136b8a2ecb6f82834a33"
        },
        "date": 1790928326476,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6285.72,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14680.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12789.34,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7240.14,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4730.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2462.65,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "fd88fa5db112483013a01fb477893358df7fc6fb",
          "message": "Release v5.3.1",
          "timestamp": "2026-10-02T23:34:35Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/fd88fa5db112483013a01fb477893358df7fc6fb"
        },
        "date": 1791014873186,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7241.81,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14897.81,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13152.16,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7004.56,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5292.92,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2270.52,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f8956047972677a3aabb3fe14a2b09a034ac3f7d",
          "message": "feat: Sync Core (#966)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-04T09:16:00Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/f8956047972677a3aabb3fe14a2b09a034ac3f7d"
        },
        "date": 1791108029396,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6060.51,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14718.01,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 11761.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7065.87,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4938.23,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2502.58,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "36efd7e4544eb8d440104214f9373730bb710d31",
          "message": "feat: Sync Core (#968)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-05T07:50:11Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/36efd7e4544eb8d440104214f9373730bb710d31"
        },
        "date": 1791188699582,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5931.96,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 11575.7,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 8937.63,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5378.16,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4715.65,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2553.19,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "68490da0c07da4cd2a0ebd2d21fec8bd465be407",
          "message": "feat: Sync Core (#985)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-06T07:32:10Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/68490da0c07da4cd2a0ebd2d21fec8bd465be407"
        },
        "date": 1791274299252,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7296.12,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14992.07,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12804.96,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6797.8,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4225.59,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2048.94,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c12f53a675ac389487d2dccf3709e9b826b8e984",
          "message": "feat: Sync Core (#1000)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-07T07:34:15Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/c12f53a675ac389487d2dccf3709e9b826b8e984"
        },
        "date": 1791360701175,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6932.71,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14462.52,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 11639.05,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5552.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4410.5,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2438.04,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "31b1bd67d84d5b7a7b1504262502f951387a57f2",
          "message": "feat: Sync Core (#1010)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-08T07:35:44Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/31b1bd67d84d5b7a7b1504262502f951387a57f2"
        },
        "date": 1791447357845,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5615.21,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14744.88,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 10681.57,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5648.13,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4220.12,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2273.7,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "158a619c5f625c1c2eb290637730cc3560a51c1c",
          "message": "feat: Sync Core (#1016)\n\nCo-authored-by: harperfastaibot[bot] <280766738+harperfastaibot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-09T04:37:54Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/158a619c5f625c1c2eb290637730cc3560a51c1c"
        },
        "date": 1791533574929,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6328.18,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14904.92,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12227.43,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6347.68,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4432.62,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2495.99,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e2c3f75d233178a647ddd56357f65046ca709cfd",
          "message": "feat: Sync Core (#1027)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-10T07:28:48Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e2c3f75d233178a647ddd56357f65046ca709cfd"
        },
        "date": 1791619484375,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 9312.53,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 25560.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12197.83,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6750.91,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4423.73,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1989.89,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ef4bcb904eff03e53a228bac6a9e0e05258d629a",
          "message": "feat: Sync Core (#1030)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-11T07:28:54Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ef4bcb904eff03e53a228bac6a9e0e05258d629a"
        },
        "date": 1791705999979,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5761.14,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14660.94,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12102.49,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7710.49,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4872.63,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2284.06,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "13e83fc6f4e2e1ad0ad61b7f7ef74ab79ce0cb41",
          "message": "feat: Sync Core (#1035)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-12T07:54:39Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/13e83fc6f4e2e1ad0ad61b7f7ef74ab79ce0cb41"
        },
        "date": 1791793700069,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7799.69,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14889.06,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12043.55,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7111.9,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4712.95,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2372.85,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f3355da63f166579c4112077e86b997b92a3aada",
          "message": "feat: Sync Core (#1039)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-13T07:39:14Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/f3355da63f166579c4112077e86b997b92a3aada"
        },
        "date": 1791879568039,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7044.99,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14579.18,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12387.87,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6698.94,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3773.86,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2137.39,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f0714155b8cd387029ab83d5824bc3d4bb892f1b",
          "message": "feat: Sync Core (#1041)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-14T07:29:39Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/f0714155b8cd387029ab83d5824bc3d4bb892f1b"
        },
        "date": 1791965141131,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7899.4,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14129,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 11728.84,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7322.06,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4621.56,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2291.77,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "170b01f5b367ccd02a7d7f241c410245d9311b36",
          "message": "feat: Sync Core (#1043)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-15T07:30:43Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/170b01f5b367ccd02a7d7f241c410245d9311b36"
        },
        "date": 1792051465038,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 8112.39,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 15326.12,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12279.57,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7008.28,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4662.24,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2549.91,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e7439cc7c06b122608cc59084e9f32ac2df3cffc",
          "message": "Confirm relayed record lock recalls instead of answering them as errors (#1040)\n\n* Confirm relayed record lock recalls with the replication pool on\n\nThe replication session's OPERATION_REQUEST responder stamped requestId\ndirectly onto the operation's result. A record_lock_recall relayed from a\nnon-coordinating pool worker answers with a frozen constant, so the stamp\nthrew and the home received the confirmed recall as an error. A planned\nrecord_lock_apply_homes transition then could not prove quiescence and\nfell back to the ~6 minute drain, which is the recurring\nrecordLockApplyRetry shrink failure on the pool Cluster shard.\n\nmaterializeOperationResponse now returns a shallow copy of a plain-object\nresult (keeping a null prototype), so the responder only writes into an\nobject the transport owns. Other result shapes are unchanged.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Copy a plain operation result by property descriptor\n\nSpread and Object.assign read every enumerable field, including symbol\ngetters the encoder never touches, and drop a non-enumerable toJSON hook\nthat msgpackr honors on a null-prototype object. Copying the descriptors\nonto a new object with the same prototype reads nothing, so the encoder\nserializes the copy exactly as it would the original.\n\nNarrow the DESIGN.md note to plain-object results, and drop the bug\nhistory from the helper's docblock and the test comment.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Leave requestId to the caller and copy plain objects from any realm\n\nThe descriptor copy carried a result's own requestId descriptor, so a\nfrozen or non-enumerable requestId still blocked or hid the caller's\nstamp. The copy now omits it. A plain object built in another realm, such\nas an application loaded into its own VM context, has a different\nObject.prototype; recognizing any root prototype copies those too.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Copy only this realm's plain objects, with a fresh requestId slot\n\nA prototype whose own prototype is null is not necessarily a realm's\nObject.prototype: a class can be re-rooted on null, and copying its\ninstance drops the private-field brand its toJSON needs. Go back to this\nrealm's Object.prototype or a null prototype, and name objects from\nanother realm as returned unchanged.\n\nDeleting the copied requestId descriptor could expose an inherited\nread-only property or setter to the caller's stamp. Define a fresh\nwritable, enumerable own slot instead.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Spread ordinary results; copy only null-prototype ones by descriptor\n\nmsgpackr encodes an ordinary object from its own enumerable string keys\nand never consults toJSON there, so a spread is an exact copy and costs\nnothing measurable: 0.31 vs 0.34 us per answer including the encode,\nagainst 1.9-4.3 us for the descriptor copy. Only a null-prototype object\nhas its toJSON honored, so only that branch keeps the descriptor copy\nwith its fresh requestId slot.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Copy an operation result only when the stamp cannot extend it\n\nEvery copy shape tried so far encoded some valid answer differently: a\nspread drops a non-enumerable constructor/toJSON pair the encoder honors\nand reads symbol getters it skips; a descriptor copy rebinds getters to\nthe copy. Copy only a plain answer that cannot take a new property (the\nfrozen record_lock_recall constant), by descriptor with a fresh requestId\nslot. Every answer the responder can already stamp is returned as is and\nencodes exactly as before. Shared mutable answers such as NOT_HOME are\nstill stamped in place, which is harmless because the stamp and the\nencode are synchronous.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Drop a test comment the fixtures already state\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Copy only when the stamp would throw\n\nA sealed answer that already owns a writable requestId takes the stamp\non base, so leave it in place too: now no answer that encoded before is\ncopied. Pin the ordinary-object symbol-getter case, which is returned as\nis and never read.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Copy exactly when the requestId assignment would throw\n\nAn own requestId setter takes the stamp on base, so a sealed answer with\none is no longer copied. An own read-only requestId throws even on an\nextensible answer, so that answer is now copied too, which fixes a case\nthat failed on base.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T02:25:22Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e7439cc7c06b122608cc59084e9f32ac2df3cffc"
        },
        "date": 1792137742713,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7009.87,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14610.65,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12331.79,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6740.16,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4959.07,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2365.06,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "39c84b340a9be9f8a8cd8dcc087e4a7414a72800",
          "message": "feat: Sync Core (#1058)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-17T07:23:50Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/39c84b340a9be9f8a8cd8dcc087e4a7414a72800"
        },
        "date": 1792223962780,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6546.13,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14562.15,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 11646.07,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6853.74,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4442.72,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2476.71,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bc74c7ec85ccbff8bf026f755fa855efbb7fd3b4",
          "message": "feat: Sync Core (#1062)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-18T07:24:12Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/bc74c7ec85ccbff8bf026f755fa855efbb7fd3b4"
        },
        "date": 1792310441048,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 7167.3,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 15523.64,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 11715.59,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7027.22,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4458.52,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2179.99,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "850e980bee6078cfb17a5b594e6ba2c499cc658b",
          "message": "feat: Sync Core (#1075)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-19T07:42:26Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/850e980bee6078cfb17a5b594e6ba2c499cc658b"
        },
        "date": 1792397903051,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6757.91,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14085.57,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12298.95,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6913.61,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4113.86,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2399.94,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3dc5419336044ebfeb88febd21e10d693b0e2d1f",
          "message": "feat: Sync Core (#1107)\n\nCo-authored-by: harperfastaibot[bot] <280766738+harperfastaibot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-22T00:18:36Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/3dc5419336044ebfeb88febd21e10d693b0e2d1f"
        },
        "date": 1792656387076,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6764.13,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 19093.35,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14546.6,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6628.86,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4736.68,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2367.01,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5452709282eb3275aa03d7c756ee2ee565218235",
          "message": "feat: Sync Core (#1111)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-23T07:31:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/5452709282eb3275aa03d7c756ee2ee565218235"
        },
        "date": 1792743073836,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 4351.54,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 15030.63,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 10896.24,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5875.65,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3958.63,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2145.69,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4548b3d12e75a24736984de6e3119d7c9abecb6d",
          "message": "feat: Sync Core (#1117)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-24T07:22:33Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/4548b3d12e75a24736984de6e3119d7c9abecb6d"
        },
        "date": 1792828791629,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6026.78,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 15795.54,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 11286.46,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5846.85,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4173.38,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2233.85,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b7f0aed9557feba1467b661498d18baa1c8482a1",
          "message": "Make Node 26 the default runtime for Harper Pro 5.4 images (#1119)\n\n* Ship Node 26 as the default runtime for 5.4\n\nNode 26 enters Active LTS on 2026-10-28 and Node 24 has left it. The\nun-suffixed harper-pro image tags (which Fabric runs) follow the\nDockerfile default, so moving that default moves the release line.\n\n- Dockerfile and Dockerfile-gpu default to Node 26; .node-version too.\n  Dockerfile-openshift stays on 24: UBI10 has no nodejs-26-minimal yet.\n- The -pc legs build on the Dockerfile's default major instead of a\n  hard-coded 24, so the pointer-compression image follows the runtime.\n- The drift check covers 24 (v5.3) and 26 (main), and matches in-flight\n  base-image builds per major via the workflow's new run-name, so one\n  major's build no longer suppresses the other's rebuild.\n- Cherry-pick test dispatch pins the target release line's own Node\n  major, read from its Dockerfile, instead of a fixed 24.\n- PR, smoke, stress and YCSB defaults and the bench runner image move\n  to 26, so tests and trends run on the shipped runtime.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Build each pc base from the release line that ships it\n\nThe drift check now runs per release branch (main, v5.3), derives the\nNode major from that branch's Dockerfile and builds from its pins, so\nthe :24 base no longer takes main's uWS/pprof pins. A publish run\nwithout the per-major title blocks every major instead of none. The\ncherry-pick test dispatch fails loudly when a release Dockerfile has\nno Node default instead of falling through to the full matrix.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Fail the pc drift check when two release lines share a Node major\n\nResolve each release line's Node major in a first job and refuse to run\nwhen two lines default to the same one: their bases would publish over\nthe same :<major> tag and their builds would cancel each other.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Fail the pc image build when the Dockerfile's build and run majors differ\n\nThe pc leg pairs the build stage's NODE_BUILD_VERSION with a pc base\npicked from NODE_VERSION; native addons only load when both share a\nmajor, so check it instead of stating it in a comment.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Inherit the global NODE_VERSION in Dockerfile-gpu's run stage\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T03:12:44Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b7f0aed9557feba1467b661498d18baa1c8482a1"
        },
        "date": 1792915328041,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5968.86,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 16005.43,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 10960.73,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6033.04,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3961.03,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2097.24,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e6570e0d566858afba69b311357ac98638fa2a64",
          "message": "Fix sourcedFrom blob metadata divergence (#647)\n\n* test(cluster): cover competing sourced blob fills\n\nPin connections to every worker on two replicated nodes and race independent sourcedFrom fills through an external barrier. Require the raw record, point reads, metadata, and blob payload to converge on one write.\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* test(cluster): harden sourced blob race coverage\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* test(cluster): harden sourced race observers\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* test(cluster): explain post-probe convergence check\n\nClarify why the raw stores are scanned again after every worker has materialized the record.\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* test(cluster): bound operation retries and take the last version row\n\nPre-push review (codex graded + Gemini + Cursor Composer + Harper-domain\nadjudication) on this rebase found several reliability/correctness gaps in\nthe harper-pro#645 regression:\n\n- rawOperation and the cluster_status poll used bare fetch with no\n  AbortSignal, so a node that accepts the connection but never answers hangs\n  the retry loop until the suite's outer timeout. Bound both, and widen the\n  add_node retry classification to treat an abort/timeout as retryable\n  (it previously only matched ECONNREFUSED/ECONNRESET/connect errors and\n  would hard-fail on a timeout instead of retrying).\n- The final per-worker assertion loop had no retry, unlike every other probe\n  in this file, so a blob mid-write/pending-replication 500 could fail a\n  trial that was otherwise converged; wrap it in the same bounded retry.\n- Nothing asserted the two source fills came from different nodes, so the\n  regression could silently degrade to racing one node against itself;\n  assert distinct originTrial.calls[].node values.\n- PairPointProbe/PairScanProbe scanned from start: null and returned the\n  first version row for a key; take the last (highest-version) row instead\n  and start the scan at the key, removing an open question about whether a\n  superseded row could stand in for the live one.\n- Reworded the post-probe re-scan comment to state why it's needed (full\n  per-node records for the deepEqual/payloadToken checks, not just the\n  version+token match waitForAllWorkers already proved) instead of\n  narrating the line below it.\n\nVerified: build clean, npm run test:unit (1068 passing), lint:required\nclean, and the targeted regression 10/10 (env -u HDB_ROOT) after each round\nof fixes — including catching that the first AbortSignal.timeout(5000) on\nadd_node was too tight for this host's current load and needed widening to\n20000ms plus the retry-classification fix above.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JipTU3AWDqkji2bbgQVgDJ\n\n* test(cluster): correct version-scan claim, surface fetch's wrapped cause\n\nDelta pre-push review round 2 (codex resume + Gemini) on the prior fix\ncommit found two real problems and disproved one of my own assumptions:\n\n- Verified against lmdb-js's own RangeOptions doc (\"Include version numbers\n  in each entry returned\") that versions:true decorates one row per key,\n  it does not expose multiple rows — so the prior commit's \"take the last\n  version row\" comment and logic were solving a problem that can't occur.\n  Simplified both probes back to a single bounded check-then-break at\n  start: target.id (keeps the earlier scan-bound efficiency fix, drops the\n  now-disproven multi-row handling and its inaccurate comment).\n- rawOperation's catch only forwarded error.message. Node's fetch wraps a\n  low-level connection failure (e.g. a peer not yet listening) in a generic\n  \"fetch failed\" TypeError and puts the real code on error.cause.code, so\n  the add_node retry-classification regex could never see it and would\n  hard-fail setup on a transient connection error instead of retrying.\n  Append error.cause.code to the forwarded message.\n- Reworded the post-probe re-scan comment: waitForAllWorkers's probes do\n  carry full records, its stability check just doesn't compare them: the\n  re-scan exists to get the node[0]/node[1] pairing the assertions need,\n  not because a full record was otherwise unavailable.\n\nDeferred (recorded for the PR body instead of fixed here — each is a\njudgment call already surfaced in round 1's decision ledger, not a defect):\nbootstrap-phase/wait-budget arithmetic that can exceed the suite's 300s\ntimeout on a genuine wedge, the barrier's fixed 10s window under load, and\nrunning all 10 trials on every cluster CI pass.\n\nVerified: build clean (also recovered node_modules from a pnpm-layout\nrewrite the review CLI made mid-run per the known\nharper-pro-local-engine-override issue: rm pnpm-lock.yaml\npnpm-workspace.yaml && npm ci), npm run test:unit (1068 passing),\nlint:required clean, targeted regression 10/10 (env -u HDB_ROOT).\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JipTU3AWDqkji2bbgQVgDJ\n\n* test(cluster): cover the equal-version tie and both storage engines\n\nThe regression only exercised the easy half of the convergence claim: the\norigin never reported a `lastModified`, so each node minted its own monotonic\nversion and ordinary version ordering settled every race. The tie — both\nreplicas at the same candidate version, which cache-fill resolution has to\nbreak without node identity — was never reached, and only the default storage\nengine ran even though the resolution branches on `isRocksDB`.\n\nAdds a `tied-late` shape that parks the losing fill at the origin until its\npeer's record has replicated in, so the fill commits against a raced record at\nan equal version, and runs the suite over rocksdb and lmdb the way\nfullyConnectedReplication.test.mjs does. A barrier that never staged two\nconcurrent fills now restages on a suite-wide budget instead of failing a\ntrial that demonstrated nothing.\n\nMutating core's guard at resources/Table.ts:7214 — either to `true` or to\n`>=`, which reinstates the divergence — survives the previous test and fails\nthis one on both engines.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(cluster): bound bootstrap phases and harden worker discovery\n\nPre-push review found three ways this file can fail as a process rather than\nas a test, all of them worse now that it bootstraps twice — once per engine.\n\n`connectNodes` budgeted each retry attempt but not each phase, so a node that\naccepts the operations socket and never answers could spend ~22 minutes across\nthe three loops, and twice that across both suites: past the 25-minute cluster\njob cap, so the workflow dies before any phase reports its own diagnostic. Each\nphase now carries one deadline and hands its remaining budget to the request.\n\n`pendingFills` was constructed and only awaited after `releaseLateFill` had\nawaited real I/O, so a fill that rejected in between reached node as an\nunhandled rejection and took the whole runner down instead of failing one\ntrial.\n\nWorker discovery aborted the bootstrap on a single transient response from a\nworker still warming up, and dropped the agents it had already opened — they\nare unreachable from `ctx.agentsByNode`, which is never assigned when the\n`Promise.all` rejects, so `after` could not close them.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(cluster): bound worker discovery and never orphan a node\n\nMaking a failed worker probe non-fatal last round removed the only thing\nbounding discovery: 40 probes each waiting out a 20s request timeout is ~13\nminutes per node. Discovery now shares the bootstrap phase budget, which drops\nto 60s so all four phases together stay inside the suite's own 300s as well as\nthe cluster job cap.\n\n`startHarper` REPLACES `nodeCtx.harper` rather than filling it in, so a node\nwhose startup threw was never recorded and `after` could not tear it down —\nthe orphaned child then held its loopback ports against the next run. The\nhandle is now captured in a `finally`. Pinned agents are likewise assigned per\nnode instead of from the `Promise.all` result, so one node failing no longer\nstrands the sockets the other already opened, and the barrier origin rejects a\n`listen` error instead of letting it reach the runner unhandled.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(cluster): settle every setup task before failing the bootstrap\n\n`Promise.all` rejects on the first failure, so `after` could run while a\nsibling was still starting a node or pinning workers; that task then published\nits handle into the suite context after cleanup had already walked it, leaving\na Harper child holding its loopback ports for the rest of the run. Both setup\nfan-outs now settle fully and rethrow the first rejection afterwards, so every\nresource is registered before teardown looks for it.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(cluster): release the barrier on every giving-up path\n\nreleaseLateFill returned early when no second fill showed up inside the\nbarrier window, leaving the origin trial unreleased. A second fill that was\nonly slow then arrived to a state that armed a fresh 10s timer on top of the\ntime it had already spent, pushing its own request past the 20s socket timeout\n— so a merely-delayed race threw out of the trial instead of restaging. The\nrelease now happens in a finally covering both waits.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(cluster): survive a hole in the pinned-agent array during teardown\n\nA node whose worker pinning threw leaves its slot unassigned, so the cleanup\nloop read `undefined.values()` and threw out of `after` before reaching\nteardownHarper — leaking both Harper children and the origin server on exactly\nthe failure it was there to clean up after.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(cluster): yield on every miss while waiting for the late fill\n\nThe wait for the parked fill only yielded when fewer than two origin calls had\narrived. Once two had, an unrecognized hostname left `findIndex` at -1 and the\nloop spun synchronously for the whole barrier window — on the same event loop\nthe barrier origin answers from, so nothing could make progress out of it.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: GPT-5 Codex <noreply@openai.com>\nCo-authored-by: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-26T12:13:33Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e6570e0d566858afba69b311357ac98638fa2a64"
        },
        "date": 1793024331747,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5872.85,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 12999.18,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 7780.77,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5226.73,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3661.42,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1957.87,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7631535b2d9b6024ffaf5bb83746e836c920e792",
          "message": "Repin core to main after harper#3571 (#1131)\n\nDispatch-Task: harper-pro-repin-core-after-3571\n\nCo-authored-by: Gemini <noreply@google.com>",
          "timestamp": "2026-10-27T03:49:22Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/7631535b2d9b6024ffaf5bb83746e836c920e792"
        },
        "date": 1793091342729,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5741.71,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 16117.63,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12471.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6317.5,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4360.55,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2358.99,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ba49f3fdbcf818ea525f41b5858e6afaf0cf8325",
          "message": "Repair a blob left PENDING when a first copy is cut off before it saves a cursor (#1140)\n\n* Test that a cursorless copy re-delivery repairs a blob aborted mid-receive\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Repair an incomplete blob on any copy re-delivery, not only cursor resumes\n\nA first copy closed mid-blob before it banks a copy cursor reconnects as\nanother full copy. The in-place repair gate required a resume cursor or a\nsame-socket copy restart, so the re-sent bytes were orphaned and the\nrecord's blob stayed PENDING. Every blob-carrying copy frame now makes one\nstored-entry read shared by the identity-tie skip and repair selection,\nwith no miss cutoff.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Skip version and node mismatches before the copy tie check, recheck close after it\n\nAlso filter the stall fixture to blob descriptors and fix the DESIGN.md\nsentence the earlier edit broke.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Recheck connection ownership after the copy stored-state await\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Recheck ownership after the leading-duplicate repair await; trim comments\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Tear down the source when the peer's setup throws; trim a comment\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Return shared results for the common copy-frame outcomes\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Keep an in-place repair target when the source cannot supply its bytes\n\nA reverse copy from a peer that lacks a record's blob now reaches the\nstored stub as a repair target; unlinking it on the peer's permanent error\ndestroyed the origin's own file (blobGapEscalationBudget). Only a freshly\nminted file is unlinked.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-27T19:27:01Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ba49f3fdbcf818ea525f41b5858e6afaf0cf8325"
        },
        "date": 1793184842244,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6089.15,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 15358.32,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12680.98,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6204.14,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4263.39,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2300.77,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b82cae2ec1efa9f0d09ca543a32c7324ef50c08d",
          "message": "ci(companion-check): retry transient GitHub 5xx so one blip does not turn main red (#1104)\n\n* ci(companion-check): retry transient GitHub 5xx in the sweep\n\nRun 39681971584 failed main on two 503s from the GitHub API; the same\nSHA was green on the 299 preceding scheduled runs. actions/github-script\ndefaults to retries: 0, so one blip fails the whole sweep.\n\nDispatch-Task: main-red-kriszyp_harper-pro_c9ab56b95_c787a03e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(companion-check): keep the sweep's guarded status write single-shot\n\nA retried write lands seconds after the sweep's freshness check and can\noverwrite a newer verdict from a pull_request_target run. Opt that one\nwrite out of retries; its failure path already posts pending.\n\nDispatch-Task: main-red-kriszyp_harper-pro_c9ab56b95_c787a03e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(companion-check): assert on request.retries, not the request key\n\nDispatch-Task: main-red-kriszyp_harper-pro_c9ab56b95_c787a03e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-30T13:13:13Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b82cae2ec1efa9f0d09ca543a32c7324ef50c08d"
        },
        "date": 1793374484761,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5684.39,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 7835.83,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 4222.24,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 3182.79,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 2408.94,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1274.38,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "3b7066bce69b54237f62e2b9e1daf90a36815550",
          "message": "Release v5.4.0-alpha.2",
          "timestamp": "2026-10-31T00:08:20Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/3b7066bce69b54237f62e2b9e1daf90a36815550"
        },
        "date": 1793453196250,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5939.89,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 19726.3,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16268.53,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6916.12,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5149.7,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2508.83,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9d8df2397d0aff627ca0d6fb2eb1893f44543c86",
          "message": "Load AGENTS.md into Claude Code sessions by importing it from CLAUDE.md (#1208)\n\nCLAUDE.md held only a prose pointer, which Claude Code does not expand, so\na session saw AGENTS.md only if it chose to open it. `@AGENTS.md` is expanded\nat session start.\n\n\nDispatch-Task: harper-pro-claude-md-import-agents\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T03:46:36Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/9d8df2397d0aff627ca0d6fb2eb1893f44543c86"
        },
        "date": 1793621910658,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6309.45,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 19837.1,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14137.46,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7236.13,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5128.76,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2568.6,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "abc868bef48896baade7b7bd1027fad2da5f1cf4",
          "message": "A defaulted replication pool no longer breaks app-resolved computed indexes or legacy residency hooks (#1202)\n\n* A defaulted replication pool no longer breaks app-resolved computed indexes or legacy residency hooks\n\nWith replication.threads omitted, core now starts no replication pool when the\napplications register Table.setResidency, Table.setResidencyById or an\napplication resolver for an indexed computed attribute (deprecated in 5.4), so\nthose databases keep replicating on HTTP workers with their hooks applied. The\npool's own startup warning for computed indexes is folded into core's\ndeprecation warning; an explicit replication.threads > 0 still refuses.\n\nFixes #1197\n\nDispatch-Task: hp-1197-pool-default-app-hazards\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBA88avYZ2sAqVBwkkC2\n\n* Pin core to harper#3833's merge commit\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-03T03:45:53Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/abc868bef48896baade7b7bd1027fad2da5f1cf4"
        },
        "date": 1793692573467,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5345.6,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 16511.33,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 11797.72,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5155.76,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3673.92,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2107.96,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7473cee99bf05330d30e3117a93da82b1f1d2344",
          "message": "A failed shared-structure save no longer makes replication peers drop records (#1260)\n\n* Replication sender reloads shared structures after a failed save\n\nA shared-structure save that throws resets the thread's encoder and marks it\nuninitialized without writing an audit record. Audit forwarding sends stored\nbytes, so nothing packs and reloads it: the sender then advertised a dictionary\nwith no typed structures, the peer replaced its decoder, and it skipped those\nrecords permanently as undecodable. Reload on the mark before comparing lengths.\n\nDispatch-Task: harper-pro-sender-structures-uninitialized\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Reload structures flag only after the reload succeeds, trim test comments\n\nDispatch-Task: harper-pro-sender-structures-uninitialized\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Drop the optional chain on the send-side structure length check\n\nDispatch-Task: harper-pro-sender-structures-uninitialized\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-04T03:41:42Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/7473cee99bf05330d30e3117a93da82b1f1d2344"
        },
        "date": 1793778906313,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5442.33,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17787.79,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14150.72,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5843.11,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4066.53,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2021.39,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "33cce4d357b45890ba46183c97a757aca8bb7155",
          "message": "Release v5.4.0-beta.2",
          "timestamp": "2026-11-05T05:41:26Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/33cce4d357b45890ba46183c97a757aca8bb7155"
        },
        "date": 1793865025407,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5163.78,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18957.52,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16540.7,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6687.49,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5130.88,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2342.73,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ed54a4c9abf2d6c54d7a60b1f1215ac7f9c4b8d8",
          "message": "Stop cleanly with a live peer, and fix residencyConversion on main (#1282)\n\n* Stop residencyConversion's restarts cleanly, so its writer replica survives them\n\nSince harper#3943 a node with a live peer exits about 5.08 s after SIGTERM, and killHarper's\ndefault grace SIGKILLs it at 5 s. The next boot replays the transaction-log tail, replay stores\nthe non-owner writer replica as a stub, and the drain has nothing to demote (:355).\n\nStop with a grace above threads.shutdownTimeout and assert exit 0, so a forced stop fails with\nits cause. Remove the #1253 diagnostics, which were scoped to this issue.\n\nRefs #1252\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-1252-residency-conversion-fix\n\n* Bump core to close WebSockets promptly on process exit (HarperFast/harper#4058)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-1252-residency-conversion-fix\n\n* Test that a stop with a live peer is quick, clean, and keeps confirmed writes\n\nA joined node stops well under 5 s and exits 0 under killHarper's default grace. A confirm=1 write\nthat commits after SIGTERM still returns and reaches the peer, with replication sockets on a pool\nworker and on the request's own worker.\n\nRefs #1252\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-1252-residency-conversion-fix\n\n* Hold the test's confirmed write until after SIGTERM, deterministically\n\nThe write now commits only once the test allows it, after the signal, instead of after a fixed\ndelay. The exit wait starts before the signal and is bounded. Also correct the stale drop-table\ncomment that said SIGTERM exits at once.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-1252-residency-conversion-fix\n\n* Fail the test's write if it is never allowed to commit\n\nFalling through after a deadline could commit before SIGTERM on a stalled runner, and the test would\npass without exercising shutdown.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-1252-residency-conversion-fix\n\n* Bump core to the head of HarperFast/harper#4058\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-1252-residency-conversion-fix\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T04:39:24Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ed54a4c9abf2d6c54d7a60b1f1215ac7f9c4b8d8"
        },
        "date": 1793951845396,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5212.79,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 15596.49,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 10903.25,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5378.25,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3846.63,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2156.05,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d94ecf6919b9d6664d810a92f6c58d7913b308a9",
          "message": "Document how confirm/replicatedConfirmation counts peers (moved from documentation) (#1273)\n\n* docs: how confirm/replicatedConfirmation counts peers, from HarperFast/documentation\n\nPorts the v5 half of the open HarperFast/documentation#723 now that the sharding page lives\nhere, updated to current behavior: since harper-pro#1031 RocksDB counts a peer only for records\nit is resident for and refuses an unreachable count before the write, while LMDB keeps the\ndatabase-wide count and times out instead.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs: the RocksDB count is database-wide when no residency applies\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T03:59:05Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d94ecf6919b9d6664d810a92f6c58d7913b308a9"
        },
        "date": 1794038042967,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5083.36,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17745.78,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13163.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6168.29,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3736.46,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2146.31,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d94ecf6919b9d6664d810a92f6c58d7913b308a9",
          "message": "Document how confirm/replicatedConfirmation counts peers (moved from documentation) (#1273)\n\n* docs: how confirm/replicatedConfirmation counts peers, from HarperFast/documentation\n\nPorts the v5 half of the open HarperFast/documentation#723 now that the sharding page lives\nhere, updated to current behavior: since harper-pro#1031 RocksDB counts a peer only for records\nit is resident for and refuses an unreachable count before the write, while LMDB keeps the\ndatabase-wide count and times out instead.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs: the RocksDB count is database-wide when no residency applies\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T03:59:05Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d94ecf6919b9d6664d810a92f6c58d7913b308a9"
        },
        "date": 1794124466391,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 4758.29,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20145.82,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15033.88,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6096.87,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4856.82,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 1988.81,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ce3d46a983ea7174675b47f20ef438a8ac13e3d9",
          "message": "feat: Sync Core (#1274)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-08T15:49:59Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ce3d46a983ea7174675b47f20ef438a8ac13e3d9"
        },
        "date": 1794210828872,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6235.57,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18371.27,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14529.5,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6493.91,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4423.63,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2404.01,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b64ae52aab39e612464f0fb5fd7b2e01fd5ff47e",
          "message": "Stop the Gemini Code Assist app reviewing every PR when it opens (#1302)\n\nThe GEMINI_ALWAYS_ON variable only gates the label-opt-in gemini-review.yml\nworkflow. Reviews from gemini-code-assist[bot] come from the GitHub App,\nwhich reviews on pull_request_opened by default when the repo has no\n.gemini/config.yaml. Turn off the automatic help, summary and review; a\n`/gemini review` comment still requests one.\n\n\nDispatch-Task: harper-pro-gemini-app-autoreview-off\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T04:11:00Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b64ae52aab39e612464f0fb5fd7b2e01fd5ff47e"
        },
        "date": 1794296997838,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6718.89,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17055.62,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13443.57,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7953.99,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 6122.89,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2567.76,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "525d16beeb4975bc5da51b765bf722cc5d5c02db",
          "message": "feat: Sync Core (#1297)\n\nCo-authored-by: harperfastaibot[bot] <280766738+harperfastaibot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-11T05:32:33Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/525d16beeb4975bc5da51b765bf722cc5d5c02db"
        },
        "date": 1794383741533,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 4993.92,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 19973.59,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16346.5,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5524.87,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3808.34,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2102.47,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c2c68e74354fb4e97d544c94f15675779fa00686",
          "message": "feat: Sync Core (#1349)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-12T07:21:27Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/c2c68e74354fb4e97d544c94f15675779fa00686"
        },
        "date": 1794470158497,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5295.91,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 19747.26,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14053.29,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5489.96,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3947.67,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2135.58,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6cf1be8730a820fbf94e20ce82eccdb794183e2d",
          "message": "feat: Sync Core (#1375)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-13T07:19:54Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/6cf1be8730a820fbf94e20ce82eccdb794183e2d"
        },
        "date": 1794556625342,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5297.88,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18066.7,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 9805.88,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5534.44,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3607.01,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2056.64,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0afa54002f332475ecffb46902bfe03e21b115e1",
          "message": "feat: Sync Core (#1418)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-14T07:18:24Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/0afa54002f332475ecffb46902bfe03e21b115e1"
        },
        "date": 1794642733029,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6570.4,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18007.78,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15450.2,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6589.55,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4798.05,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2351.12,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "73a97dbca97123ab4b722aebe9c93ad059036c3c",
          "message": "feat: Sync Core (#1420)\n\nCo-authored-by: harperfastaibot[bot] <280766738+harperfastaibot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-15T02:21:19Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/73a97dbca97123ab4b722aebe9c93ad059036c3c"
        },
        "date": 1794729140754,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5580.87,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20867.07,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 17511.39,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6038.9,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4464.24,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2334.77,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49cf06fa956d91c67d328767d89113386cc1294c",
          "message": "feat: Sync Core (#1423)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-16T07:26:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/49cf06fa956d91c67d328767d89113386cc1294c"
        },
        "date": 1794816384066,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5888.31,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20470.79,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16733.25,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6877.75,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4489.41,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2250.92,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "945f5c0e5736e7d25e466fbe37fa3a6bbacc2ed3",
          "message": "feat: Sync Core (#1434)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-17T07:19:30Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/945f5c0e5736e7d25e466fbe37fa3a6bbacc2ed3"
        },
        "date": 1794902073945,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 4862.14,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17185.87,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15389.31,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5695.11,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5229.29,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2194.1,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8aeba725027f4fe200db9d6bf577931a2d497295",
          "message": "feat: Sync Core (#1445)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-18T07:21:40Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/8aeba725027f4fe200db9d6bf577931a2d497295"
        },
        "date": 1794988570335,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6107.02,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18109.43,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 11614.23,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6063.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4483.14,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2429.6,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "aa6067f4631504fc58974eced65135772320d2ae",
          "message": "feat: Sync Core (#1450)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-19T07:19:36Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/aa6067f4631504fc58974eced65135772320d2ae"
        },
        "date": 1795075095278,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 4269.9,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 9517.53,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 10392.18,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5637.6,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3972.02,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2144.28,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c646ccf1242294d31317cea90ea6316e824bc144",
          "message": "feat: Sync Core (#1477)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-20T07:19:31Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/c646ccf1242294d31317cea90ea6316e824bc144"
        },
        "date": 1795161382282,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5233.7,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20122.71,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16244.16,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6382.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3857.18,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2265.42,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c423b3d458b46d97918bac8b0017f9d06a3e6d6e",
          "message": "feat: Sync Core (#1480)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-21T07:18:31Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/c423b3d458b46d97918bac8b0017f9d06a3e6d6e"
        },
        "date": 1795247660879,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5314.39,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 19235.24,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14312.36,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5984.26,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3860.95,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2262.28,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c423b3d458b46d97918bac8b0017f9d06a3e6d6e",
          "message": "feat: Sync Core (#1480)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-21T07:18:31Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/c423b3d458b46d97918bac8b0017f9d06a3e6d6e"
        },
        "date": 1795333999273,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5290.62,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20072.75,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15358.5,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5534.31,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4258.62,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2281.2,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a3608c8840694777a8e1ce2976817e4cb0ae2e36",
          "message": "feat: Sync Core (#1484)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-23T07:21:44Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/a3608c8840694777a8e1ce2976817e4cb0ae2e36"
        },
        "date": 1795420452055,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5871.91,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20560.77,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 17821.16,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6724.39,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5126.14,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2392.5,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7127b0db014758598bdcb71b0fd928ed5f34054f",
          "message": "feat: Sync Core (#1493)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-24T07:20:45Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/7127b0db014758598bdcb71b0fd928ed5f34054f"
        },
        "date": 1795506886375,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5872.19,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 19992.61,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15154.66,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6431.01,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4120.84,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2389.23,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3a8110ea9625e848797154d7514a64c3b849e0e7",
          "message": "feat: Sync Core (#1498)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-25T07:20:03Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/3a8110ea9625e848797154d7514a64c3b849e0e7"
        },
        "date": 1795593367797,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5578.56,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 19122.12,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15654.99,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5656.38,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3967.81,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2315.92,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "27172cbcdfcbe2bd2b8394671270933669889112",
          "message": "feat: Sync Core (#1500)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-26T07:20:30Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/27172cbcdfcbe2bd2b8394671270933669889112"
        },
        "date": 1795679779373,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 4941.34,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20691.66,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16443.61,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5632.53,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4406,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2301.69,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a20817d4aa5bed57f1cbb1ef0917419f5d9564d3",
          "message": "feat: Sync Core (#1502)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-27T07:20:12Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/a20817d4aa5bed57f1cbb1ef0917419f5d9564d3"
        },
        "date": 1795766184736,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5071.03,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20904.39,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15495.07,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5739.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3857.05,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2299.16,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3880ccd1ce70cd582192b0171e5b2a02e3e41eaa",
          "message": "feat: Sync Core (#1504)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-28T07:17:28Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/3880ccd1ce70cd582192b0171e5b2a02e3e41eaa"
        },
        "date": 1795852320593,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5376.06,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20904.75,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15166.81,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6413.81,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4135.52,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2516.31,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3880ccd1ce70cd582192b0171e5b2a02e3e41eaa",
          "message": "feat: Sync Core (#1504)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-28T07:17:28Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/3880ccd1ce70cd582192b0171e5b2a02e3e41eaa"
        },
        "date": 1795938793910,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5240.6,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17377.32,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15768.82,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6274.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4227.34,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2396.71,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b766999c2a42ac21951a0363e683a9fcd265a8af",
          "message": "feat: Sync Core (#1508)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-30T07:22:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b766999c2a42ac21951a0363e683a9fcd265a8af"
        },
        "date": 1796025648403,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5262.16,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20054.1,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13142.97,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5397.04,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3718.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2234.35,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d370e36f231f09beb9fd06f78ee2997745d523bf",
          "message": "feat: Sync Core (#1512)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-12-01T07:29:56Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d370e36f231f09beb9fd06f78ee2997745d523bf"
        },
        "date": 1796112337796,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5775.99,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18646.48,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14221.22,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6025.91,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4661.24,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2335.16,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d370e36f231f09beb9fd06f78ee2997745d523bf",
          "message": "feat: Sync Core (#1512)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-12-01T07:29:56Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d370e36f231f09beb9fd06f78ee2997745d523bf"
        },
        "date": 1796198616541,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5670.68,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17773.33,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16243.28,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7013.32,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4883.06,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2356.32,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d370e36f231f09beb9fd06f78ee2997745d523bf",
          "message": "feat: Sync Core (#1512)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-12-01T07:29:56Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d370e36f231f09beb9fd06f78ee2997745d523bf"
        },
        "date": 1796285148333,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5698.86,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 19806.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16488.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5593.36,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4059.33,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2343.88,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d370e36f231f09beb9fd06f78ee2997745d523bf",
          "message": "feat: Sync Core (#1512)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-12-01T07:29:56Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d370e36f231f09beb9fd06f78ee2997745d523bf"
        },
        "date": 1796371147527,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 4594.77,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 15283.33,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 11992.45,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5200.33,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3872.59,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2173.13,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "424130a450524a7064a033e4a5edea8127dc4ffc",
          "message": "Keep a non-owner's retrieval socket open across a sharding-completeness change (#1523)\n\n* Keep a non-owner's retrieval socket open across a sharding-completeness change\n\nA node's sharding-completeness change (sharding-baseline-changed) closed\nevery identity-bound socket for the database with 1011, including an HTTP\nworker's cache-miss retrieval socket. Its in-flight GET_RECORD was rejected,\nor the next read found the socket down, and Replicator.load answered 502\n(nonOwnerRetrievalConnection.test.mjs:129 on main).\n\nThe stale state a completeness change leaves (this node's NODE_NAME\ncertificate and starts, the sender's subscribe-time origin restriction) only\nmatters to a replication stream; GET_RECORD checks completeness per request.\nreplicateOverWS now closes at once only a bound socket carrying a stream.\nAny other socket records the change and closes with the same 1011 before a\nstream starts on it: sending or receiving SUBSCRIPTION_REQUEST (rechecked\nafter the inbound setup awaits), or receiving COPY_START or an audit frame.\nA change that lands before the peer identifies is no longer dropped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Close a stale subscription setup before its recovery bound, and a socket once it streams\n\nRound-1 review fixes:\n- A completeness change during the inbound setup's send-authorization\n  await now abandons the setup before noteShardingResumeBound records a\n  bound, and the 503 exit there ends the hdb_nodes watch too.\n- A socket that started receiving a stream without this node's\n  SUBSCRIPTION_REQUEST (receivingStream) is closed at the change at once,\n  so a copy it is running stops instead of finishing on stale admission.\n- The integration test reads a second, cold key after the change, waits\n  for the held broadcast to be sent (a positive log control), waits for\n  the owner's shard map before picking keys, and always tears down.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Treat an emptied inbound subscription as carrying no stream\n\nAn empty SUBSCRIPTION_REQUEST ends the sender's stream, so a completeness\nchange records the refresh on that socket instead of closing it, and a\nlater SUBSCRIPTION_REQUEST takes it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* End the hdb_nodes watch on every partial-setup exit; worker-side test signal\n\nRound-2 review fixes:\n- Every exit of an inbound SUBSCRIPTION_REQUEST setup after the hdb_nodes\n  watch registers now ends it (endSubscriptionSetup), not only the stale\n  completeness exit.\n- An outbound connection with emptied subscriptions carries no stream, the\n  same as an emptied inbound one.\n- The audit-frame check reads the owed flag inline and writes\n  receivingStream only on the first frame.\n- The test hold stops polling when bootstrap drains and falls through to\n  the broadcast if it cannot write its marker; each thread logs when it\n  handled a held database's broadcast, and the integration test waits for\n  the HTTP worker's line before its second read.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Keep an emptied outbound leg for its terminal close; one flag read per audit frame\n\nRound-3 review fixes:\n- An outbound connection whose subscriptions were emptied waits for its\n  own terminal close, even if it streamed before, so a completeness change\n  only records the refresh on it.\n- The non-503 rethrow and the unsubscribe return of the inbound setup end\n  the hdb_nodes watch too.\n- The audit-frame path reads one flag per frame once a stream has started.\n- The test hold rechecks the bootstrap drain after its wait and stays off\n  for an empty directory variable.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Close a socket with any stream evidence at once; resume bound math inside its try\n\nRound-4 review fixes:\n- The watcher again closes at once a bound socket with a non-empty\n  subscription list or one that has received a stream frame, even if its\n  outbound list was later emptied: keeping such a leg open let in-flight\n  frames apply under the stale agreement, and the close matches what the\n  watcher did before this branch.\n- The resume-bound computation runs inside the try that ends the\n  hdb_nodes watch on failure.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-04T20:42:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/424130a450524a7064a033e4a5edea8127dc4ffc"
        },
        "date": 1796457249042,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5580.77,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18052.57,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14606.64,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6169.31,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4042.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2291.22,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "424130a450524a7064a033e4a5edea8127dc4ffc",
          "message": "Keep a non-owner's retrieval socket open across a sharding-completeness change (#1523)\n\n* Keep a non-owner's retrieval socket open across a sharding-completeness change\n\nA node's sharding-completeness change (sharding-baseline-changed) closed\nevery identity-bound socket for the database with 1011, including an HTTP\nworker's cache-miss retrieval socket. Its in-flight GET_RECORD was rejected,\nor the next read found the socket down, and Replicator.load answered 502\n(nonOwnerRetrievalConnection.test.mjs:129 on main).\n\nThe stale state a completeness change leaves (this node's NODE_NAME\ncertificate and starts, the sender's subscribe-time origin restriction) only\nmatters to a replication stream; GET_RECORD checks completeness per request.\nreplicateOverWS now closes at once only a bound socket carrying a stream.\nAny other socket records the change and closes with the same 1011 before a\nstream starts on it: sending or receiving SUBSCRIPTION_REQUEST (rechecked\nafter the inbound setup awaits), or receiving COPY_START or an audit frame.\nA change that lands before the peer identifies is no longer dropped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Close a stale subscription setup before its recovery bound, and a socket once it streams\n\nRound-1 review fixes:\n- A completeness change during the inbound setup's send-authorization\n  await now abandons the setup before noteShardingResumeBound records a\n  bound, and the 503 exit there ends the hdb_nodes watch too.\n- A socket that started receiving a stream without this node's\n  SUBSCRIPTION_REQUEST (receivingStream) is closed at the change at once,\n  so a copy it is running stops instead of finishing on stale admission.\n- The integration test reads a second, cold key after the change, waits\n  for the held broadcast to be sent (a positive log control), waits for\n  the owner's shard map before picking keys, and always tears down.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Treat an emptied inbound subscription as carrying no stream\n\nAn empty SUBSCRIPTION_REQUEST ends the sender's stream, so a completeness\nchange records the refresh on that socket instead of closing it, and a\nlater SUBSCRIPTION_REQUEST takes it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* End the hdb_nodes watch on every partial-setup exit; worker-side test signal\n\nRound-2 review fixes:\n- Every exit of an inbound SUBSCRIPTION_REQUEST setup after the hdb_nodes\n  watch registers now ends it (endSubscriptionSetup), not only the stale\n  completeness exit.\n- An outbound connection with emptied subscriptions carries no stream, the\n  same as an emptied inbound one.\n- The audit-frame check reads the owed flag inline and writes\n  receivingStream only on the first frame.\n- The test hold stops polling when bootstrap drains and falls through to\n  the broadcast if it cannot write its marker; each thread logs when it\n  handled a held database's broadcast, and the integration test waits for\n  the HTTP worker's line before its second read.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Keep an emptied outbound leg for its terminal close; one flag read per audit frame\n\nRound-3 review fixes:\n- An outbound connection whose subscriptions were emptied waits for its\n  own terminal close, even if it streamed before, so a completeness change\n  only records the refresh on it.\n- The non-503 rethrow and the unsubscribe return of the inbound setup end\n  the hdb_nodes watch too.\n- The audit-frame path reads one flag per frame once a stream has started.\n- The test hold rechecks the bootstrap drain after its wait and stays off\n  for an empty directory variable.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Close a socket with any stream evidence at once; resume bound math inside its try\n\nRound-4 review fixes:\n- The watcher again closes at once a bound socket with a non-empty\n  subscription list or one that has received a stream frame, even if its\n  outbound list was later emptied: keeping such a leg open let in-flight\n  frames apply under the stale agreement, and the close matches what the\n  watcher did before this branch.\n- The resume-bound computation runs inside the try that ends the\n  hdb_nodes watch on failure.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-04T20:42:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/424130a450524a7064a033e4a5edea8127dc4ffc"
        },
        "date": 1796543672625,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6702.83,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18483.35,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15618.35,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5674.43,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5125.12,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2107.56,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "424130a450524a7064a033e4a5edea8127dc4ffc",
          "message": "Keep a non-owner's retrieval socket open across a sharding-completeness change (#1523)\n\n* Keep a non-owner's retrieval socket open across a sharding-completeness change\n\nA node's sharding-completeness change (sharding-baseline-changed) closed\nevery identity-bound socket for the database with 1011, including an HTTP\nworker's cache-miss retrieval socket. Its in-flight GET_RECORD was rejected,\nor the next read found the socket down, and Replicator.load answered 502\n(nonOwnerRetrievalConnection.test.mjs:129 on main).\n\nThe stale state a completeness change leaves (this node's NODE_NAME\ncertificate and starts, the sender's subscribe-time origin restriction) only\nmatters to a replication stream; GET_RECORD checks completeness per request.\nreplicateOverWS now closes at once only a bound socket carrying a stream.\nAny other socket records the change and closes with the same 1011 before a\nstream starts on it: sending or receiving SUBSCRIPTION_REQUEST (rechecked\nafter the inbound setup awaits), or receiving COPY_START or an audit frame.\nA change that lands before the peer identifies is no longer dropped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Close a stale subscription setup before its recovery bound, and a socket once it streams\n\nRound-1 review fixes:\n- A completeness change during the inbound setup's send-authorization\n  await now abandons the setup before noteShardingResumeBound records a\n  bound, and the 503 exit there ends the hdb_nodes watch too.\n- A socket that started receiving a stream without this node's\n  SUBSCRIPTION_REQUEST (receivingStream) is closed at the change at once,\n  so a copy it is running stops instead of finishing on stale admission.\n- The integration test reads a second, cold key after the change, waits\n  for the held broadcast to be sent (a positive log control), waits for\n  the owner's shard map before picking keys, and always tears down.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Treat an emptied inbound subscription as carrying no stream\n\nAn empty SUBSCRIPTION_REQUEST ends the sender's stream, so a completeness\nchange records the refresh on that socket instead of closing it, and a\nlater SUBSCRIPTION_REQUEST takes it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* End the hdb_nodes watch on every partial-setup exit; worker-side test signal\n\nRound-2 review fixes:\n- Every exit of an inbound SUBSCRIPTION_REQUEST setup after the hdb_nodes\n  watch registers now ends it (endSubscriptionSetup), not only the stale\n  completeness exit.\n- An outbound connection with emptied subscriptions carries no stream, the\n  same as an emptied inbound one.\n- The audit-frame check reads the owed flag inline and writes\n  receivingStream only on the first frame.\n- The test hold stops polling when bootstrap drains and falls through to\n  the broadcast if it cannot write its marker; each thread logs when it\n  handled a held database's broadcast, and the integration test waits for\n  the HTTP worker's line before its second read.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Keep an emptied outbound leg for its terminal close; one flag read per audit frame\n\nRound-3 review fixes:\n- An outbound connection whose subscriptions were emptied waits for its\n  own terminal close, even if it streamed before, so a completeness change\n  only records the refresh on it.\n- The non-503 rethrow and the unsubscribe return of the inbound setup end\n  the hdb_nodes watch too.\n- The audit-frame path reads one flag per frame once a stream has started.\n- The test hold rechecks the bootstrap drain after its wait and stays off\n  for an empty directory variable.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Close a socket with any stream evidence at once; resume bound math inside its try\n\nRound-4 review fixes:\n- The watcher again closes at once a bound socket with a non-empty\n  subscription list or one that has received a stream frame, even if its\n  outbound list was later emptied: keeping such a leg open let in-flight\n  frames apply under the stale agreement, and the close matches what the\n  watcher did before this branch.\n- The resume-bound computation runs inside the try that ends the\n  hdb_nodes watch on failure.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-04T20:42:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/424130a450524a7064a033e4a5edea8127dc4ffc"
        },
        "date": 1796630260183,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5205.45,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17233.85,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14804.05,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5396.31,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4140.36,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2452.28,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "4115a9fe652f6ddceffd7c9484e0f1e1b666ca62",
          "message": "chore(deps): update pin digests",
          "timestamp": "2026-12-07T09:43:08Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/4115a9fe652f6ddceffd7c9484e0f1e1b666ca62"
        },
        "date": 1796718050889,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5364.85,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18783.81,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15165.57,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6235.61,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4258.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2209.11,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "38824dbad84661ca41f3f0b03c7e11fff7431491",
          "message": "Let the sharding bootstrap echo check tolerate a retired origin's bounded hdb_nodes re-logs on node 3 (#1527) (#1528)\n\n* Keep the sharding bootstrap echo check at three copies, except node 3's bounded re-logs of the retired origin's hdb_nodes entries\n\nshardingBootstrap.test.mjs's assertNoEcho has failed on one cluster leg in about\n1 of 3 main runs since 2026-11-20, and on two legs at 4115a9fe6. Every failure\nhas the same fingerprint: at the post-restore check, node 3 (offline while test\n4 removed the original node 2) holds 4 to 12 copies of one of that retired\norigin's hdb_nodes entries. That is a bounded product defect, filed as #1527,\nnot the re-log loop (#1306, thousands of copies) the check exists to catch.\n\nBootstrapEcho now reports every entry logged more than three times (capped,\nwith the total) instead of a single maximum, and a pure helper,\nauditEchoViolations, applies the limits. Every entry keeps the limit of three,\nexcept that at the post-restore check node 3's hdb_nodes entries from a\nretired origin may reach 50: 4x the worst seen, far below the smallest loop\nseen (1,417). A report cut at the cap, or a malformed one, fails. assertNoEcho\nlogs any repeated entries it sees, so CI records the counts.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Report the most-copied entry per table and log, so no diagnostic cap can fail the echo check\n\nBootstrapEcho returned every entry over three copies, capped at 200, and a\nreport cut at the cap failed even when every entry was within its budget.\nThe budgets are per table and log, so the fixture now reports the most-copied\nentry for each table and log that has one over three copies, with how many\nentries there are over three. The response stays a few rows and needs no cap.\n\nauditEchoViolations now rejects a report that is not that list, an entry\nwithout a table, or a count of three or less, and assertNoEcho names the node\nand checkpoint when it does. It logs the report only after validating it.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Name up to five over-limit entries per log in the echo report, and word it as a check, not a time\n\nThe report kept only the most-copied entry per table and log, so the other\nentries over three copies lost their identity; narrowing the #1527 tolerance\nto a record or operation needs them. Each group now lists up to five of them.\nThe audit scan counts the whole log, so the log line and the error context say\n\"at the <write> check\" rather than \"after <write>\".\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T04:00:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/38824dbad84661ca41f3f0b03c7e11fff7431491"
        },
        "date": 1796803084691,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5875.77,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17909.29,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14839.95,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6690.4,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5770.92,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2274.61,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "38824dbad84661ca41f3f0b03c7e11fff7431491",
          "message": "Let the sharding bootstrap echo check tolerate a retired origin's bounded hdb_nodes re-logs on node 3 (#1527) (#1528)\n\n* Keep the sharding bootstrap echo check at three copies, except node 3's bounded re-logs of the retired origin's hdb_nodes entries\n\nshardingBootstrap.test.mjs's assertNoEcho has failed on one cluster leg in about\n1 of 3 main runs since 2026-11-20, and on two legs at 4115a9fe6. Every failure\nhas the same fingerprint: at the post-restore check, node 3 (offline while test\n4 removed the original node 2) holds 4 to 12 copies of one of that retired\norigin's hdb_nodes entries. That is a bounded product defect, filed as #1527,\nnot the re-log loop (#1306, thousands of copies) the check exists to catch.\n\nBootstrapEcho now reports every entry logged more than three times (capped,\nwith the total) instead of a single maximum, and a pure helper,\nauditEchoViolations, applies the limits. Every entry keeps the limit of three,\nexcept that at the post-restore check node 3's hdb_nodes entries from a\nretired origin may reach 50: 4x the worst seen, far below the smallest loop\nseen (1,417). A report cut at the cap, or a malformed one, fails. assertNoEcho\nlogs any repeated entries it sees, so CI records the counts.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Report the most-copied entry per table and log, so no diagnostic cap can fail the echo check\n\nBootstrapEcho returned every entry over three copies, capped at 200, and a\nreport cut at the cap failed even when every entry was within its budget.\nThe budgets are per table and log, so the fixture now reports the most-copied\nentry for each table and log that has one over three copies, with how many\nentries there are over three. The response stays a few rows and needs no cap.\n\nauditEchoViolations now rejects a report that is not that list, an entry\nwithout a table, or a count of three or less, and assertNoEcho names the node\nand checkpoint when it does. It logs the report only after validating it.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Name up to five over-limit entries per log in the echo report, and word it as a check, not a time\n\nThe report kept only the most-copied entry per table and log, so the other\nentries over three copies lost their identity; narrowing the #1527 tolerance\nto a record or operation needs them. Each group now lists up to five of them.\nThe audit scan counts the whole log, so the log line and the error context say\n\"at the <write> check\" rather than \"after <write>\".\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T04:00:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/38824dbad84661ca41f3f0b03c7e11fff7431491"
        },
        "date": 1796889488658,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6534.71,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18580.01,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15174.18,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6092.83,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5381.4,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2380.26,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "38824dbad84661ca41f3f0b03c7e11fff7431491",
          "message": "Let the sharding bootstrap echo check tolerate a retired origin's bounded hdb_nodes re-logs on node 3 (#1527) (#1528)\n\n* Keep the sharding bootstrap echo check at three copies, except node 3's bounded re-logs of the retired origin's hdb_nodes entries\n\nshardingBootstrap.test.mjs's assertNoEcho has failed on one cluster leg in about\n1 of 3 main runs since 2026-11-20, and on two legs at 4115a9fe6. Every failure\nhas the same fingerprint: at the post-restore check, node 3 (offline while test\n4 removed the original node 2) holds 4 to 12 copies of one of that retired\norigin's hdb_nodes entries. That is a bounded product defect, filed as #1527,\nnot the re-log loop (#1306, thousands of copies) the check exists to catch.\n\nBootstrapEcho now reports every entry logged more than three times (capped,\nwith the total) instead of a single maximum, and a pure helper,\nauditEchoViolations, applies the limits. Every entry keeps the limit of three,\nexcept that at the post-restore check node 3's hdb_nodes entries from a\nretired origin may reach 50: 4x the worst seen, far below the smallest loop\nseen (1,417). A report cut at the cap, or a malformed one, fails. assertNoEcho\nlogs any repeated entries it sees, so CI records the counts.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Report the most-copied entry per table and log, so no diagnostic cap can fail the echo check\n\nBootstrapEcho returned every entry over three copies, capped at 200, and a\nreport cut at the cap failed even when every entry was within its budget.\nThe budgets are per table and log, so the fixture now reports the most-copied\nentry for each table and log that has one over three copies, with how many\nentries there are over three. The response stays a few rows and needs no cap.\n\nauditEchoViolations now rejects a report that is not that list, an entry\nwithout a table, or a count of three or less, and assertNoEcho names the node\nand checkpoint when it does. It logs the report only after validating it.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Name up to five over-limit entries per log in the echo report, and word it as a check, not a time\n\nThe report kept only the most-copied entry per table and log, so the other\nentries over three copies lost their identity; narrowing the #1527 tolerance\nto a record or operation needs them. Each group now lists up to five of them.\nThe audit scan counts the whole log, so the log line and the error context say\n\"at the <write> check\" rather than \"after <write>\".\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T04:00:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/38824dbad84661ca41f3f0b03c7e11fff7431491"
        },
        "date": 1796975976185,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5024.17,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18713.92,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14420.46,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5697.74,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3840.06,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2385.37,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "38824dbad84661ca41f3f0b03c7e11fff7431491",
          "message": "Let the sharding bootstrap echo check tolerate a retired origin's bounded hdb_nodes re-logs on node 3 (#1527) (#1528)\n\n* Keep the sharding bootstrap echo check at three copies, except node 3's bounded re-logs of the retired origin's hdb_nodes entries\n\nshardingBootstrap.test.mjs's assertNoEcho has failed on one cluster leg in about\n1 of 3 main runs since 2026-11-20, and on two legs at 4115a9fe6. Every failure\nhas the same fingerprint: at the post-restore check, node 3 (offline while test\n4 removed the original node 2) holds 4 to 12 copies of one of that retired\norigin's hdb_nodes entries. That is a bounded product defect, filed as #1527,\nnot the re-log loop (#1306, thousands of copies) the check exists to catch.\n\nBootstrapEcho now reports every entry logged more than three times (capped,\nwith the total) instead of a single maximum, and a pure helper,\nauditEchoViolations, applies the limits. Every entry keeps the limit of three,\nexcept that at the post-restore check node 3's hdb_nodes entries from a\nretired origin may reach 50: 4x the worst seen, far below the smallest loop\nseen (1,417). A report cut at the cap, or a malformed one, fails. assertNoEcho\nlogs any repeated entries it sees, so CI records the counts.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Report the most-copied entry per table and log, so no diagnostic cap can fail the echo check\n\nBootstrapEcho returned every entry over three copies, capped at 200, and a\nreport cut at the cap failed even when every entry was within its budget.\nThe budgets are per table and log, so the fixture now reports the most-copied\nentry for each table and log that has one over three copies, with how many\nentries there are over three. The response stays a few rows and needs no cap.\n\nauditEchoViolations now rejects a report that is not that list, an entry\nwithout a table, or a count of three or less, and assertNoEcho names the node\nand checkpoint when it does. It logs the report only after validating it.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Name up to five over-limit entries per log in the echo report, and word it as a check, not a time\n\nThe report kept only the most-copied entry per table and log, so the other\nentries over three copies lost their identity; narrowing the #1527 tolerance\nto a record or operation needs them. Each group now lists up to five of them.\nThe audit scan counts the whole log, so the log line and the error context say\n\"at the <write> check\" rather than \"after <write>\".\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T04:00:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/38824dbad84661ca41f3f0b03c7e11fff7431491"
        },
        "date": 1797062399631,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 4836.84,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 16496.89,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 12927.98,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5692.65,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4520,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2099.4,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "38824dbad84661ca41f3f0b03c7e11fff7431491",
          "message": "Let the sharding bootstrap echo check tolerate a retired origin's bounded hdb_nodes re-logs on node 3 (#1527) (#1528)\n\n* Keep the sharding bootstrap echo check at three copies, except node 3's bounded re-logs of the retired origin's hdb_nodes entries\n\nshardingBootstrap.test.mjs's assertNoEcho has failed on one cluster leg in about\n1 of 3 main runs since 2026-11-20, and on two legs at 4115a9fe6. Every failure\nhas the same fingerprint: at the post-restore check, node 3 (offline while test\n4 removed the original node 2) holds 4 to 12 copies of one of that retired\norigin's hdb_nodes entries. That is a bounded product defect, filed as #1527,\nnot the re-log loop (#1306, thousands of copies) the check exists to catch.\n\nBootstrapEcho now reports every entry logged more than three times (capped,\nwith the total) instead of a single maximum, and a pure helper,\nauditEchoViolations, applies the limits. Every entry keeps the limit of three,\nexcept that at the post-restore check node 3's hdb_nodes entries from a\nretired origin may reach 50: 4x the worst seen, far below the smallest loop\nseen (1,417). A report cut at the cap, or a malformed one, fails. assertNoEcho\nlogs any repeated entries it sees, so CI records the counts.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Report the most-copied entry per table and log, so no diagnostic cap can fail the echo check\n\nBootstrapEcho returned every entry over three copies, capped at 200, and a\nreport cut at the cap failed even when every entry was within its budget.\nThe budgets are per table and log, so the fixture now reports the most-copied\nentry for each table and log that has one over three copies, with how many\nentries there are over three. The response stays a few rows and needs no cap.\n\nauditEchoViolations now rejects a report that is not that list, an entry\nwithout a table, or a count of three or less, and assertNoEcho names the node\nand checkpoint when it does. It logs the report only after validating it.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Name up to five over-limit entries per log in the echo report, and word it as a check, not a time\n\nThe report kept only the most-copied entry per table and log, so the other\nentries over three copies lost their identity; narrowing the #1527 tolerance\nto a record or operation needs them. Each group now lists up to five of them.\nThe audit scan counts the whole log, so the log line and the error context say\n\"at the <write> check\" rather than \"after <write>\".\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T04:00:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/38824dbad84661ca41f3f0b03c7e11fff7431491"
        },
        "date": 1797148640530,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5808.78,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18676.71,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15723.39,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5882.98,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4617.14,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2348.22,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "11d0a55a7a7d4a9a6366bb00d378c1cf96ca0a0a",
          "message": "chore(deps): update actions/setup-node action to v7.2.0 (#1544)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-14T07:22:12Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/11d0a55a7a7d4a9a6366bb00d378c1cf96ca0a0a"
        },
        "date": 1797235796005,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5410.92,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17519.87,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15095.36,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6386.64,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4166.8,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2166.37,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "1649369edc214b3278c054c943b4cb2e413ba2e9",
          "message": "chore(deps): update actions/setup-node action to v7.2.0",
          "timestamp": "2026-12-14T07:16:11Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/1649369edc214b3278c054c943b4cb2e413ba2e9"
        },
        "date": 1797321701131,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6245.19,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 16590.58,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13705.79,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5467.23,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3982.36,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2212.05,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "1649369edc214b3278c054c943b4cb2e413ba2e9",
          "message": "chore(deps): update actions/setup-node action to v7.2.0",
          "timestamp": "2026-12-14T07:16:11Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/1649369edc214b3278c054c943b4cb2e413ba2e9"
        },
        "date": 1797407611566,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6871.24,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20578.81,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16156.53,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5950.38,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4439.45,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2227.99,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "1649369edc214b3278c054c943b4cb2e413ba2e9",
          "message": "chore(deps): update actions/setup-node action to v7.2.0",
          "timestamp": "2026-12-14T07:16:11Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/1649369edc214b3278c054c943b4cb2e413ba2e9"
        },
        "date": 1797495774064,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5218.54,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 19460.9,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15050.05,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5757.64,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3966.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2176.02,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dfd664cb2b191dfa1071d9dff85e7663abe1a2e3",
          "message": "Fix the powerLossOwnOriginRecovery same-boot restart flake by checking data's recovery decisions, not any held report (#1545)\n\n* Check the same-boot restart's own-origin asks for data at the decision, not by any held report\n\npowerLossOwnOriginRecovery's same-boot restart subtest failed on main (run\n49321784047, one leg) with \"A asked a peer for its own writes after a process\nrestart\". Recovery epochs are per database, system included, and the test only\nawaits data's recovery before the crash. When B's system socket is still in\nreconnect backoff, B never reports for system, so the continued system epoch\nrightly asks B again after the restart (DESIGN 39), and the shared `held`\nmarker fired.\n\nThe marker was also the wrong observation point: it is written only after a\npeer's whole pass settles, and the subtest never bounds C's pass, so its\nabsence could not prove that A did not ask. A test-only hook now records each\npeer's ask/no-ask at the recoveryRangeFor call. The subtest waits, bounded, for\nboth peers' data decisions and requires \"no\". The sync-failure subtest requires\n\"yes\" from both as a positive control. The hook is gated by the existing\nHARPER_TEST_HOLD_OWN_ORIGIN_REPORT_DIR, so production behavior does not change.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Publish own-origin recovery decisions as empty files named by the decision\n\nThe decision stamp was written as a payload after the file was created or\ntruncated, so the test's poll could read an empty value. Each decision is now\nan empty `asked-<database>/<peer>.yes|.no` file created with `wx`, so a reader\nneeds only readdir and a `yes` from any thread wins. The per-database directory\nalso removes the database/peer name aliasing. The same-boot subtest releases\nany report it parked, and the hold log line names its database.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Wait for data's own parked report, and encode the test markers' names\n\n`held` is written for every database, so the lock subtests could start their\n\"rows back, report not yet durable\" checks on a parked system report while\ndata's rows were still in flight. The hold also writes held-<database>, and\nboth subtests wait on held-data. Decision markers move under\nasked/<database>/ with both name segments percent-encoded, and every\ncrashAndRestartA registers its release as soon as it creates the hold\ndirectory, so a parked report settles even when the restart's mesh wait fails.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Park an own-origin report even when its hold marker cannot be written\n\nA failed marker write used to reject the hold, so the report went straight to\nretry while a held-<database> written just before it already satisfied the\ntest's wait. The marker writes now only log on failure, and the report still\nparks until release. The test encodes held-<DB> the way the writer does.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T12:57:14Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/dfd664cb2b191dfa1071d9dff85e7663abe1a2e3"
        },
        "date": 1797580666082,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5264.89,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18296.62,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13244.95,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5726.39,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3760.77,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2540.62,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dfd664cb2b191dfa1071d9dff85e7663abe1a2e3",
          "message": "Fix the powerLossOwnOriginRecovery same-boot restart flake by checking data's recovery decisions, not any held report (#1545)\n\n* Check the same-boot restart's own-origin asks for data at the decision, not by any held report\n\npowerLossOwnOriginRecovery's same-boot restart subtest failed on main (run\n49321784047, one leg) with \"A asked a peer for its own writes after a process\nrestart\". Recovery epochs are per database, system included, and the test only\nawaits data's recovery before the crash. When B's system socket is still in\nreconnect backoff, B never reports for system, so the continued system epoch\nrightly asks B again after the restart (DESIGN 39), and the shared `held`\nmarker fired.\n\nThe marker was also the wrong observation point: it is written only after a\npeer's whole pass settles, and the subtest never bounds C's pass, so its\nabsence could not prove that A did not ask. A test-only hook now records each\npeer's ask/no-ask at the recoveryRangeFor call. The subtest waits, bounded, for\nboth peers' data decisions and requires \"no\". The sync-failure subtest requires\n\"yes\" from both as a positive control. The hook is gated by the existing\nHARPER_TEST_HOLD_OWN_ORIGIN_REPORT_DIR, so production behavior does not change.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Publish own-origin recovery decisions as empty files named by the decision\n\nThe decision stamp was written as a payload after the file was created or\ntruncated, so the test's poll could read an empty value. Each decision is now\nan empty `asked-<database>/<peer>.yes|.no` file created with `wx`, so a reader\nneeds only readdir and a `yes` from any thread wins. The per-database directory\nalso removes the database/peer name aliasing. The same-boot subtest releases\nany report it parked, and the hold log line names its database.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Wait for data's own parked report, and encode the test markers' names\n\n`held` is written for every database, so the lock subtests could start their\n\"rows back, report not yet durable\" checks on a parked system report while\ndata's rows were still in flight. The hold also writes held-<database>, and\nboth subtests wait on held-data. Decision markers move under\nasked/<database>/ with both name segments percent-encoded, and every\ncrashAndRestartA registers its release as soon as it creates the hold\ndirectory, so a parked report settles even when the restart's mesh wait fails.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Park an own-origin report even when its hold marker cannot be written\n\nA failed marker write used to reject the hold, so the report went straight to\nretry while a held-<database> written just before it already satisfied the\ntest's wait. The marker writes now only log on failure, and the report still\nparks until release. The test encodes held-<DB> the way the writer does.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T12:57:14Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/dfd664cb2b191dfa1071d9dff85e7663abe1a2e3"
        },
        "date": 1797666810913,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5483.76,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18704.23,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15265.36,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6079.27,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3954.83,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2484.92,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dfd664cb2b191dfa1071d9dff85e7663abe1a2e3",
          "message": "Fix the powerLossOwnOriginRecovery same-boot restart flake by checking data's recovery decisions, not any held report (#1545)\n\n* Check the same-boot restart's own-origin asks for data at the decision, not by any held report\n\npowerLossOwnOriginRecovery's same-boot restart subtest failed on main (run\n49321784047, one leg) with \"A asked a peer for its own writes after a process\nrestart\". Recovery epochs are per database, system included, and the test only\nawaits data's recovery before the crash. When B's system socket is still in\nreconnect backoff, B never reports for system, so the continued system epoch\nrightly asks B again after the restart (DESIGN 39), and the shared `held`\nmarker fired.\n\nThe marker was also the wrong observation point: it is written only after a\npeer's whole pass settles, and the subtest never bounds C's pass, so its\nabsence could not prove that A did not ask. A test-only hook now records each\npeer's ask/no-ask at the recoveryRangeFor call. The subtest waits, bounded, for\nboth peers' data decisions and requires \"no\". The sync-failure subtest requires\n\"yes\" from both as a positive control. The hook is gated by the existing\nHARPER_TEST_HOLD_OWN_ORIGIN_REPORT_DIR, so production behavior does not change.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Publish own-origin recovery decisions as empty files named by the decision\n\nThe decision stamp was written as a payload after the file was created or\ntruncated, so the test's poll could read an empty value. Each decision is now\nan empty `asked-<database>/<peer>.yes|.no` file created with `wx`, so a reader\nneeds only readdir and a `yes` from any thread wins. The per-database directory\nalso removes the database/peer name aliasing. The same-boot subtest releases\nany report it parked, and the hold log line names its database.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Wait for data's own parked report, and encode the test markers' names\n\n`held` is written for every database, so the lock subtests could start their\n\"rows back, report not yet durable\" checks on a parked system report while\ndata's rows were still in flight. The hold also writes held-<database>, and\nboth subtests wait on held-data. Decision markers move under\nasked/<database>/ with both name segments percent-encoded, and every\ncrashAndRestartA registers its release as soon as it creates the hold\ndirectory, so a parked report settles even when the restart's mesh wait fails.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Park an own-origin report even when its hold marker cannot be written\n\nA failed marker write used to reject the hold, so the report went straight to\nretry while a held-<database> written just before it already satisfied the\ntest's wait. The marker writes now only log on failure, and the report still\nparks until release. The test encodes held-<DB> the way the writer does.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T12:57:14Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/dfd664cb2b191dfa1071d9dff85e7663abe1a2e3"
        },
        "date": 1797753111948,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6001.14,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20449.21,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 17269.68,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7460.99,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4646.51,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2319.33,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dfd664cb2b191dfa1071d9dff85e7663abe1a2e3",
          "message": "Fix the powerLossOwnOriginRecovery same-boot restart flake by checking data's recovery decisions, not any held report (#1545)\n\n* Check the same-boot restart's own-origin asks for data at the decision, not by any held report\n\npowerLossOwnOriginRecovery's same-boot restart subtest failed on main (run\n49321784047, one leg) with \"A asked a peer for its own writes after a process\nrestart\". Recovery epochs are per database, system included, and the test only\nawaits data's recovery before the crash. When B's system socket is still in\nreconnect backoff, B never reports for system, so the continued system epoch\nrightly asks B again after the restart (DESIGN 39), and the shared `held`\nmarker fired.\n\nThe marker was also the wrong observation point: it is written only after a\npeer's whole pass settles, and the subtest never bounds C's pass, so its\nabsence could not prove that A did not ask. A test-only hook now records each\npeer's ask/no-ask at the recoveryRangeFor call. The subtest waits, bounded, for\nboth peers' data decisions and requires \"no\". The sync-failure subtest requires\n\"yes\" from both as a positive control. The hook is gated by the existing\nHARPER_TEST_HOLD_OWN_ORIGIN_REPORT_DIR, so production behavior does not change.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Publish own-origin recovery decisions as empty files named by the decision\n\nThe decision stamp was written as a payload after the file was created or\ntruncated, so the test's poll could read an empty value. Each decision is now\nan empty `asked-<database>/<peer>.yes|.no` file created with `wx`, so a reader\nneeds only readdir and a `yes` from any thread wins. The per-database directory\nalso removes the database/peer name aliasing. The same-boot subtest releases\nany report it parked, and the hold log line names its database.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Wait for data's own parked report, and encode the test markers' names\n\n`held` is written for every database, so the lock subtests could start their\n\"rows back, report not yet durable\" checks on a parked system report while\ndata's rows were still in flight. The hold also writes held-<database>, and\nboth subtests wait on held-data. Decision markers move under\nasked/<database>/ with both name segments percent-encoded, and every\ncrashAndRestartA registers its release as soon as it creates the hold\ndirectory, so a parked report settles even when the restart's mesh wait fails.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Park an own-origin report even when its hold marker cannot be written\n\nA failed marker write used to reject the hold, so the report went straight to\nretry while a held-<database> written just before it already satisfied the\ntest's wait. The marker writes now only log on failure, and the report still\nparks until release. The test encodes held-<DB> the way the writer does.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T12:57:14Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/dfd664cb2b191dfa1071d9dff85e7663abe1a2e3"
        },
        "date": 1797839733532,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6072.49,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18622.22,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15778.48,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6594.13,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4214.27,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2441.98,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "eb3b72c1a124a964ea25f078ddcb415276176c87",
          "message": "chore(deps): update softprops/action-gh-release action to v3.0.6",
          "timestamp": "2026-12-21T12:01:08Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/eb3b72c1a124a964ea25f078ddcb415276176c87"
        },
        "date": 1797926018658,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5133.48,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 17248.38,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 15371.96,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6607.56,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4808.9,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2258.24,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "eb3b72c1a124a964ea25f078ddcb415276176c87",
          "message": "chore(deps): update softprops/action-gh-release action to v3.0.6",
          "timestamp": "2026-12-21T12:01:08Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/eb3b72c1a124a964ea25f078ddcb415276176c87"
        },
        "date": 1798012444481,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5176.16,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20367.45,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16826.17,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6672.31,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4685.47,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2427.65,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "eb3b72c1a124a964ea25f078ddcb415276176c87",
          "message": "chore(deps): update softprops/action-gh-release action to v3.0.6",
          "timestamp": "2026-12-21T12:01:08Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/eb3b72c1a124a964ea25f078ddcb415276176c87"
        },
        "date": 1798099091113,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5307.86,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 13582.69,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 8511.15,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6045.25,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3964.8,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2190.65,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "eb3b72c1a124a964ea25f078ddcb415276176c87",
          "message": "chore(deps): update softprops/action-gh-release action to v3.0.6",
          "timestamp": "2026-12-21T12:01:08Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/eb3b72c1a124a964ea25f078ddcb415276176c87"
        },
        "date": 1798185181343,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6144.04,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20704.91,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16894.11,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6603.51,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 5171.48,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2279.2,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "01bff6df42582a11817255314f9c984f8c528910",
          "message": "Merge pull request #1556 from HarperFast/renovate/all-digests\n\nchore(deps): update pin digests",
          "timestamp": "2026-12-28T11:04:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/01bff6df42582a11817255314f9c984f8c528910"
        },
        "date": 1798469689343,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 4483.63,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 14425.2,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 11055.22,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 4849.03,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3534.38,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2363.63,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "01bff6df42582a11817255314f9c984f8c528910",
          "message": "Merge pull request #1556 from HarperFast/renovate/all-digests\n\nchore(deps): update pin digests",
          "timestamp": "2026-12-28T11:04:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/01bff6df42582a11817255314f9c984f8c528910"
        },
        "date": 1798530658476,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5669.93,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18789.51,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14854.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6547.68,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 7029.26,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2730.46,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "01bff6df42582a11817255314f9c984f8c528910",
          "message": "Merge pull request #1556 from HarperFast/renovate/all-digests\n\nchore(deps): update pin digests",
          "timestamp": "2026-12-28T11:04:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/01bff6df42582a11817255314f9c984f8c528910"
        },
        "date": 1798617322518,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5038.18,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 18605.77,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 14597.42,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5468.46,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 3978.08,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2360.85,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "01bff6df42582a11817255314f9c984f8c528910",
          "message": "Merge pull request #1556 from HarperFast/renovate/all-digests\n\nchore(deps): update pin digests",
          "timestamp": "2026-12-28T11:04:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/01bff6df42582a11817255314f9c984f8c528910"
        },
        "date": 1798703539705,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5271.91,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 20226.02,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 13397.85,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 6366.7,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 4785.63,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2851.17,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "01bff6df42582a11817255314f9c984f8c528910",
          "message": "Merge pull request #1556 from HarperFast/renovate/all-digests\n\nchore(deps): update pin digests",
          "timestamp": "2026-12-28T11:04:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/01bff6df42582a11817255314f9c984f8c528910"
        },
        "date": 1798789826916,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 6411.41,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 19461.61,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16989.23,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 5141.64,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 7271.64,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2891.5,
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "01bff6df42582a11817255314f9c984f8c528910",
          "message": "Merge pull request #1556 from HarperFast/renovate/all-digests\n\nchore(deps): update pin digests",
          "timestamp": "2026-12-28T11:04:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/01bff6df42582a11817255314f9c984f8c528910"
        },
        "date": 1798876139878,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "load — bulk insert",
            "value": 5871.14,
            "unit": "records/sec"
          },
          {
            "name": "workload C — Read only (100% read)",
            "value": 19332.6,
            "unit": "ops/sec"
          },
          {
            "name": "workload B — Read mostly (95% read / 5% update)",
            "value": 16388.64,
            "unit": "ops/sec"
          },
          {
            "name": "workload A — Update heavy (50% read / 50% update)",
            "value": 7698.09,
            "unit": "ops/sec"
          },
          {
            "name": "workload F — Read-modify-write (50% read / 50% read-modify-write)",
            "value": 6647.95,
            "unit": "ops/sec"
          },
          {
            "name": "workload E — Short ranges (95% scan / 5% insert)",
            "value": 2888.03,
            "unit": "ops/sec"
          }
        ]
      }
    ],
    "YCSB Cluster Latency p99": [
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9afa7ea758d05eb7b067e91af5b19f20bb40c3ab",
          "message": "feat: Sync Core (#365)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-13T11:50:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/9afa7ea758d05eb7b067e91af5b19f20bb40c3ab"
        },
        "date": 1781435624059,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.17,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 62.19,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 70.41,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 19.9,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 21.35,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 71.51,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 147.26,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 247.39,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 145.48,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "2cb2f0d23bb86e15b77cba10ecf481371d5950e0",
          "message": "test(replication): authoritative-table blob byte-integrity after receive-side save failure\n\nAdds a stress-gated integration regression guard under integrationTests/cluster/ for the\nauthoritative (non-caching) blob path: a receive-side blob save fails on the follower\nmid-stream, the follower restarts, and after the watermark-driven re-stream every record's\nfile-backed blob must be present, full-size, and byte-for-byte correct -- verified with the\nSOURCE node offline so a read cannot re-source and mask a missing blob.\n\n  - fixture-large-blob-authoritative: a plain @table @export AuthLocation (NO sourcedFrom)\n    with a SeedAuthLocation GET endpoint that writes deterministic 50 KB file-backed blobs,\n    and an AuthLocationImage resource serving the raw bytes for byte-exact verification. The\n    component is deployed to BOTH nodes (replicated to the leader for schema+data, and\n    explicitly to the follower so it serves the REST export used by the integrity check).\n  - reuses #368's fixture-blob-fail-transient injector to fail one receive-side blob save.\n\nStacks on #368 (the blob-gap durability watermark): this test passes on the watermark\nreceive path -- the follower converges with no wedge and the disrupted record's blob is\nre-saved by the natural same-version overwrite of the re-streamed record.\n\nNOTE: this commit drops the core-side repair from harper PR #1281. That PR added a dedicated\nrepair at the identity-tie duplicate-drop in core Table._writeUpdate, on the theory that the\nre-streamed authoritative record arrives as an identity-tie duplicate and is dropped, leaving\nthe row's blob reference dangling. Empirical testing on the watermark-based #368 path showed\notherwise: across repeated runs the disrupted record's blob is reliably re-saved by the\nnatural same-version overwrite (the audit-walk auditStore.get lookup that gated the repair\nbranch reliably misses, so the record never reaches the tie-drop), and the repair branch never\nfired. The core submodule pointer is therefore reverted to #368's base (no repair), and this\ntest is retained as the lasting value: it guards the data-integrity OUTCOME rather than the\nmechanism. See PR #1281 for the disposition.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-13T22:03:22Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/2cb2f0d23bb86e15b77cba10ecf481371d5950e0"
        },
        "date": 1781526620808,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 92.72,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 90.27,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 102.88,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 126.83,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 138.44,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 160.98,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 313.81,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 371.94,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 544.12,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "cefb6ceffc74f839117eafa1ae372d9dd5b2f513",
          "message": "5.1.2",
          "timestamp": "2026-06-16T05:02:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cefb6ceffc74f839117eafa1ae372d9dd5b2f513"
        },
        "date": 1781611891279,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.15,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 102.84,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 113.17,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 126.56,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 139.67,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 126.5,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 242.9,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 310.13,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 476.36,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fa16ed40a85d6d09f745ac31dfc847fc3bdfe593",
          "message": "feat: Sync Core (#407)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-17T11:49:59Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/fa16ed40a85d6d09f745ac31dfc847fc3bdfe593"
        },
        "date": 1781697073108,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.98,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.95,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.55,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 90.27,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 112.01,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 67.92,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 144.79,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 385.11,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 107.14,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bdadb1ecf3587a1cf3f46b239abf449c092ddc9e",
          "message": "test(fixture): remove artificial async delays from blob generator in cluster test fixture (#408)\n\nThe sourcedFrom blob used 150 async yields with 0–9ms delays (total ~675ms). After\nharper#1341 (fix blob cleanup on skipped replication applies), the replication commit for\na received record now awaits the blob's save promise before committing — intentional, so\nthe record isn't stored before its blob is durable. This pushed the effective commit time\nfor Location/2 on node 1 past the test's 500ms wait, causing `bodyFrom1.random !==\nbodyFrom2.random` because node 1 re-invoked the source's get() independently.\n\nRemove the per-yield delays (they were ornamental). The generator now completes\nsynchronously, the blob saves in one I/O burst, and the 500ms replication window is ample.\n\nFixes the consistent shard 4/4 failure across all Node versions (v22/v24/v26) introduced\nby harper#1341 + hp#405 for the v5.1.4 release.\n\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-17T15:12:30Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/bdadb1ecf3587a1cf3f46b239abf449c092ddc9e"
        },
        "date": 1781782946171,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.53,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 59.27,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 68.43,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 30.35,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 32.29,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 96.68,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 179.55,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 151.3,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 436.35,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "24818b15a78e5b08f72bdd7ec5d3f999be68b140",
          "message": "bench-runner: support org-level runner registration (default SCOPE=org)\n\nThe ephemeral bench runner was hard-coded to a repo-scoped registration on\nHarperFast/harper-pro, so only harper-pro workflows could use the harper-bench\nhost. Register at org scope by default (org URL + org registration token) so a\nsingle host loop — and thus a single job at a time, preserving comparable perf\nnumbers — serves every HarperFast repo's bench workflow (e.g. harper's new\nperf-benchmarks-nightly). SCOPE=repo restores the previous single-repo behavior.\n\nRequires the gh token to carry the admin:org scope for org-token minting.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-18T23:59:31Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/24818b15a78e5b08f72bdd7ec5d3f999be68b140"
        },
        "date": 1781869648916,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.31,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.06,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.02,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 72.38,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 80.92,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 59.66,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 122.65,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 258.25,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 103.7,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "28c831017a8dd58ad82a1e0daabfb71622928e63",
          "message": "Release v5.1.6",
          "timestamp": "2026-06-19T20:38:43Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/28c831017a8dd58ad82a1e0daabfb71622928e63"
        },
        "date": 1781954361701,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.01,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 28.93,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 33.32,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 49.21,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 51.45,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 64.57,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 134.68,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 262.09,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 97.4,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b8e54ddc0645a34eda496b044ad6264a405e1c8a",
          "message": "feat: Sync Core (#441)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-20T11:44:39Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b8e54ddc0645a34eda496b044ad6264a405e1c8a"
        },
        "date": 1782041526582,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.67,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.32,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.08,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 21.39,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 22.57,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 20.83,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 40.44,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 56.44,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 142.69,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "85f176c70401f4d08b04f35f0e67b23697048426",
          "message": "feat: Sync Core (#447)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-21T11:54:27Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/85f176c70401f4d08b04f35f0e67b23697048426"
        },
        "date": 1782130987387,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.27,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.29,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.01,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 16.93,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 17.99,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 18.17,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 35.36,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 113.8,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 42.93,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6bb5289f313591b428a4ec92e43c1be7581df551",
          "message": "test(cluster): promote QA-campaign cluster regression tests (#442)\n\n* test(cluster): promote QA-campaign cluster regression tests\n\nAdd three cluster regression tests verified passing on main:\n- replicationConflictDeterminism: LWW convergence, no split-brain, addTo CRDT merge\n- typedStructReplicationDivergence: randomAccessFields:true replication across pre-diverged/late-join/restart (#1163 guard)\n- blobOrphanFullCopyConverges: TTL-orphaned blobs don't wedge full-copy (#403/#405/#429 guard)\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>\n\n* test(cluster): rename QA fixtures to match test names\n\nfixture-qa014-conflict      -> fixture-replication-conflict-determinism\nfixture-qa178-struct-dict   -> fixture-typed-struct-replication-divergence\nfixture-qa177-blob-ttl-copy -> fixture-blob-orphan-full-copy-converges\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* fix(lint): prefix unused label param with underscore\n\n---------\n\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-23T00:03:20Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/6bb5289f313591b428a4ec92e43c1be7581df551"
        },
        "date": 1782219292912,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.65,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.08,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.97,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.21,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.08,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 16.16,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 30.84,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 96.02,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 42.32,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "4cc414043c2bfec5727ea0ff3ce59800a1adc789",
          "message": "Release v5.1.11",
          "timestamp": "2026-06-24T02:09:53Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/4cc414043c2bfec5727ea0ff3ce59800a1adc789"
        },
        "date": 1782300283164,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.89,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.8,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.04,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.1,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.34,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 15.6,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 30.56,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 108.23,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 42.14,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "714c0743ba6d7d62c7b69da900e5ecbd12fcb771",
          "message": "Release v5.1.14",
          "timestamp": "2026-06-25T18:45:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/714c0743ba6d7d62c7b69da900e5ecbd12fcb771"
        },
        "date": 1782473112815,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.24,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 8.25,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.29,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.31,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.73,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 16.78,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 32.67,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 137.4,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 39.63,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2abdcd084443dcf8172dc94704ef5fec9637ee1",
          "message": "feat: Sync Core (#493)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-26T12:36:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d2abdcd084443dcf8172dc94704ef5fec9637ee1"
        },
        "date": 1782558087667,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.9,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.99,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.06,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.46,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.22,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 16.35,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 31.85,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 107.15,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 34.14,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2abdcd084443dcf8172dc94704ef5fec9637ee1",
          "message": "feat: Sync Core (#493)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-26T12:36:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d2abdcd084443dcf8172dc94704ef5fec9637ee1"
        },
        "date": 1782644901881,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.98,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.57,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.36,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.3,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.47,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 16.11,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 31.36,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 96.6,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 39.81,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2abdcd084443dcf8172dc94704ef5fec9637ee1",
          "message": "feat: Sync Core (#493)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-06-26T12:36:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d2abdcd084443dcf8172dc94704ef5fec9637ee1"
        },
        "date": 1782734573692,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.38,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.03,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.24,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 29.66,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 31.53,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 15.55,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 29.51,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 104.85,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 43.24,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5572723f24f7f407051b89f157a60e60853cc627",
          "message": "chore(deps): update actions/checkout action to v7 (#501)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-29T15:12:27Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/5572723f24f7f407051b89f157a60e60853cc627"
        },
        "date": 1782776798552,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.98,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.4,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.38,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 34.89,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 42.18,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 15.89,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 31.32,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 140.69,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 45.85,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Nathan Heskew",
            "username": "heskew",
            "email": "nathan@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "11fda005b62c5e319a61ba55888a978abb023791",
          "message": "Merge pull request #503 from HarperFast/chore/bump-ai-review-prompts-67d7611\n\nchore(ci): bump ai-review-prompts to 9cf49d2 (calibration #70 + prompt-ref tracking #71)",
          "timestamp": "2026-06-30T04:46:05Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/11fda005b62c5e319a61ba55888a978abb023791"
        },
        "date": 1782818759335,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.53,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.99,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.01,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.54,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.38,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 15.91,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 30.98,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 37.94,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 124.72,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Nathan Heskew",
            "username": "heskew",
            "email": "nathan@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "11fda005b62c5e319a61ba55888a978abb023791",
          "message": "Merge pull request #503 from HarperFast/chore/bump-ai-review-prompts-67d7611\n\nchore(ci): bump ai-review-prompts to 9cf49d2 (calibration #70 + prompt-ref tracking #71)",
          "timestamp": "2026-06-30T04:46:05Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/11fda005b62c5e319a61ba55888a978abb023791"
        },
        "date": 1782905302684,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.51,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.03,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.88,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.13,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.24,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 16.86,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 33.13,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 88.88,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 33.11,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "b9f083c2b94a8570a181ea59afd087b5b0401358",
          "message": "Release v5.1.15",
          "timestamp": "2026-07-01T14:20:09Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b9f083c2b94a8570a181ea59afd087b5b0401358"
        },
        "date": 1782991135578,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.95,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.85,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.7,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.64,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.5,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 32.7,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 65.89,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 52.69,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 170.04,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f379f162996d6f7562c945dd26be9b639d4a142d",
          "message": "Make replication connection state authoritative via shared memory (W1, #431) (#445)\n\n* Make replication connection state authoritative via shared memory (W1, #431)\n\nThe main thread infers each outbound (db,peer) subscription's connected\nstate from edge-triggered worker->main messages, which desync when a\nterminal/idle state is reached without a 'close' (open-but-idle wedge,\ninto the existing per-(db,peer) shared-memory Float64Array (slots 9-12:\nstate/liveness/error-code/error-time). The main thread reads it as truth:\ncluster_status reports the accurate connected plus a new lastConnectionError\n(#214), and reconcileWorkers corrects the inferred flag against it, feeding\nthe existing wedge recovery.\n\nconnected = CONNECTED state AND fresh liveness, so a worker that died or\nwedged without writing DOWN still reads down once liveness goes stale.\nLiveness is written at the NODE_NAME handshake, on pong, and on received\ndata; a backpressure pause refreshes it (matching shouldTerminateIdlePing's\npauseReasons exemption). LIVENESS_STALE_MS derives from PING_TIMEOUT.\n\nFirst of two PRs for W1 (#431); this is the state-truth data plane.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>\n\n* Write wall-clock Date.now() to liveness slot in the backpressure-pause refresh\n\nLAST_LIVENESS_TIME_POSITION holds a wall-clock timestamp that the main thread\ncompares against Date.now() in deriveConnectionTruth. The backpressure-pause\nrefresh in sendPing was writing lastByteActivity (performance.now(), a monotonic\nclock relative to process start), so the slot would read as far in the past and\na healthy-but-paused link would be marked stale/down — the opposite of the\nrefresh's intent. Write Date.now() instead, matching every other liveness write.\n\nAddresses the gemini-code-assist critical review finding on #445.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-07-02T15:52:45Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/f379f162996d6f7562c945dd26be9b639d4a142d"
        },
        "date": 1783077279214,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.99,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.82,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.49,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.17,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 27.51,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 22.47,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.59,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 102.25,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 41.15,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f379f162996d6f7562c945dd26be9b639d4a142d",
          "message": "Make replication connection state authoritative via shared memory (W1, #431) (#445)\n\n* Make replication connection state authoritative via shared memory (W1, #431)\n\nThe main thread infers each outbound (db,peer) subscription's connected\nstate from edge-triggered worker->main messages, which desync when a\nterminal/idle state is reached without a 'close' (open-but-idle wedge,\ninto the existing per-(db,peer) shared-memory Float64Array (slots 9-12:\nstate/liveness/error-code/error-time). The main thread reads it as truth:\ncluster_status reports the accurate connected plus a new lastConnectionError\n(#214), and reconcileWorkers corrects the inferred flag against it, feeding\nthe existing wedge recovery.\n\nconnected = CONNECTED state AND fresh liveness, so a worker that died or\nwedged without writing DOWN still reads down once liveness goes stale.\nLiveness is written at the NODE_NAME handshake, on pong, and on received\ndata; a backpressure pause refreshes it (matching shouldTerminateIdlePing's\npauseReasons exemption). LIVENESS_STALE_MS derives from PING_TIMEOUT.\n\nFirst of two PRs for W1 (#431); this is the state-truth data plane.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>\n\n* Write wall-clock Date.now() to liveness slot in the backpressure-pause refresh\n\nLAST_LIVENESS_TIME_POSITION holds a wall-clock timestamp that the main thread\ncompares against Date.now() in deriveConnectionTruth. The backpressure-pause\nrefresh in sendPing was writing lastByteActivity (performance.now(), a monotonic\nclock relative to process start), so the slot would read as far in the past and\na healthy-but-paused link would be marked stale/down — the opposite of the\nrefresh's intent. Write Date.now() instead, matching every other liveness write.\n\nAddresses the gemini-code-assist critical review finding on #445.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-07-02T15:52:45Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/f379f162996d6f7562c945dd26be9b639d4a142d"
        },
        "date": 1783162678390,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.16,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.35,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.48,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.38,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.28,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 29.75,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 15.23,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 107.95,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 43.5,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bcd9c8f54156141e9136bb52f81c1efeaa245dd0",
          "message": "feat: Sync Core (#519)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-04T18:36:06Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/bcd9c8f54156141e9136bb52f81c1efeaa245dd0"
        },
        "date": 1783249347323,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.25,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.38,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.27,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.43,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.28,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 15.74,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 29.15,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 107.25,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 33.91,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bcd9c8f54156141e9136bb52f81c1efeaa245dd0",
          "message": "feat: Sync Core (#519)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-04T18:36:06Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/bcd9c8f54156141e9136bb52f81c1efeaa245dd0"
        },
        "date": 1783338713499,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.03,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.49,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.13,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.28,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.31,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 15.44,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 29.81,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 110.3,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 44.52,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "795d5cd24012feba06300ff535a1f0b63a9b0307",
          "message": "feat(replication): expose connection-truth liveness age in cluster_status (#431)\n\ncluster_status already reports the shared-memory connection truth (connected\noverride + lastConnectionError, from #445). Add the missing piece: lastLiveness,\nthe wall-clock of the link's last proof-of-life (handshake/pong/receive stamp).\nOperators — and the W1 watchdog-demotion soak — need to see how fresh the truth\nbehind `connected` is, distinguishing an actively-alive link from one nearing\nthe staleness window.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-07-06T04:17:25Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/795d5cd24012feba06300ff535a1f0b63a9b0307"
        },
        "date": 1783423241708,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.53,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.58,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.56,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 16.23,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 17.61,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 15.13,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 27.89,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 103.66,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 33.73,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lavinia",
            "username": "ldt1996",
            "email": "lavinia@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9af593e81ed571b369635fcdc71bd5e273d8a84b",
          "message": "fix(replication): bound the blob send path under backpressure (#534)\n\n* fix(replication): bound blob-send concurrency and sweep orphan blob streams every 60s\n\n* fix(replication): resolve writer drain wait on close, guard callback pushes with wsClosed, floor the sweep interval (review)",
          "timestamp": "2026-07-07T18:06:48Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/9af593e81ed571b369635fcdc71bd5e273d8a84b"
        },
        "date": 1783508448617,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.9,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 5.78,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 6.55,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 16.47,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 22.19,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 15.07,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 29.95,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 34.64,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 119.88,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "e40e8ba4c90bd9395ea4cd33d30866942c7b8883",
          "message": "fix(replication): harden closeOnInboundMessageError logging (PR #511 review)\n\nGemini findings: guard the logger access fully (the log must never\nprevent the close) and make the decode-error log readable when the\ntable decoder is unknown.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-01T22:58:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e40e8ba4c90bd9395ea4cd33d30866942c7b8883"
        },
        "date": 1783682529610,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.19,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.2,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.33,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.43,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.49,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 15.7,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 30.06,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 43.52,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 96.88,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "c5850bde98a0fbb66ae55a8734761e7f5b49cd1f",
          "message": "test: guard every HARPER_BUILTIN_COMPONENTS entry has a defaultConfig.yaml key\n\nPer PR #560 review: nothing previously enforced that a built-in\ncomponent registered in bin/harper.js actually has a matching key in\nstatic/defaultConfig.yaml, so componentLoader.ts's\n`if (!config[componentName]) continue;` can silently skip loading any\nfuture built-in the same way it did secretCustody. Verified this test\nfails with the pre-fix defaultConfig.yaml (missing secretCustody key)\nand passes with it restored.",
          "timestamp": "2026-07-10T20:42:20Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/c5850bde98a0fbb66ae55a8734761e7f5b49cd1f"
        },
        "date": 1783766756179,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.96,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.76,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.99,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 16.84,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 17.63,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 15.3,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 29.35,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 82.86,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 34.85,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "7f4e30a40cfda9e0c4adc24b09a8113897b59a08",
          "message": "chore: bump version to 5.2.0-alpha.3\n\nBump core submodule to latest main (31de6a3b).",
          "timestamp": "2026-07-11T22:57:01Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/7f4e30a40cfda9e0c4adc24b09a8113897b59a08"
        },
        "date": 1783853366745,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.51,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.32,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.28,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.41,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 31.61,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 16.12,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 30.86,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 85.58,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 33.92,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "7f4e30a40cfda9e0c4adc24b09a8113897b59a08",
          "message": "chore: bump version to 5.2.0-alpha.3\n\nBump core submodule to latest main (31de6a3b).",
          "timestamp": "2026-07-11T22:57:01Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/7f4e30a40cfda9e0c4adc24b09a8113897b59a08"
        },
        "date": 1783941830673,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.32,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.88,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.1,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.54,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.6,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 16.17,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 30.86,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 113.52,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 49.65,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "3215f3357c9325eaf3062096eb39853452f4027d",
          "message": "fix: tighten engines.node to match re2's install-time requirement\n\nre2 (and its node-gyp source-build fallback) requires\n^22.22.2 || ^24.15.0 || >=26.0.0, narrower than the root package.json's\n^22.18.0 || >=24.0.0. Node 22.18.0-22.22.1 and 24.0.0-24.14.x satisfy\nthe old range but not re2's, so an install on one of those patch\nversions would warn/fail. Tighten the declared range to match.",
          "timestamp": "2026-07-14T01:24:10Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/3215f3357c9325eaf3062096eb39853452f4027d"
        },
        "date": 1784026735196,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.73,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.82,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.84,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 42.96,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 46.54,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 42.5,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 85.35,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 74.43,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 188.52,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0b49587f56d4bf6fb55703c0818b47ee2af610cf",
          "message": "Constrain replication mesh when the system database is replicated (#572)\n\n* spike: directional hdb_nodes self-record to constrain mesh under system replication\n\nDerive a directional replicates object (sendsTo/receivesFrom, per-database) for a\nnode's own hdb_nodes record from its config routes instead of a blanket replicates:true.\nLets the system db replicate for discovery/config propagation while user-db connections\nstay on the configured topology, enforced by the existing #498 gates.\n\nIncludes two integration repros (3-tier chain; per-database opposite directions).\nValidated by hot-patching dist; see repro output in session.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>\n\n* Constrain replication mesh when the system database is replicated\n\nDerive a directional hdb_nodes self-record from a node's config routes\n(computeSelfReplicates) instead of a blanket replicates:true, so `system`\ncan replicate for discovery/config propagation without every aggregation\nnode opening direct connections to every discovered peer. The existing\n#498 gates consult the propagated directional record; opt-in, so nodes\nwith no directional routes keep legacy full-mesh.\n\n- computeSelfReplicates + getConfiguredRoutes extracted/module-scoped; opt-in\n  (only when >=1 directional route), explicit-none yields empty (not true).\n- ensureThisNode compares replicates structurally so config/deploy reloads refresh it.\n- setNode/addNodeBack derive the self-record the same way and drop the blanket\n  sends:true on directional peer records (was short-circuiting the allow-list).\n- mergeReconstructedNode preserves a peer's last-known directional replicates\n  through a transient decode miss (no topology widening).\n- Unit tests (computeSelfReplicates/mergeReconstructedNode); integration tests\n  for transitive 3-tier, per-db opposite directions, and excluded-peer churn.\n- DESIGN.md documents the mechanism and its boundaries.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* fix: guard non-array sendsTo/receivesFrom, fix lint\n\n- computeSelfReplicates: Array.isArray guard on rep.sendsTo/receivesFrom\n  instead of `|| []` — route config comes from YAML and isn't schema-\n  validated, so a misconfigured non-array value would throw in the\n  for...of and crash boot. Matches the existing guard in\n  routeEntriesIncludePeer. Per gemini-code-assist review on PR #572.\n- systemDbPerDbDirectionRepro.test.mjs: remove unused nodeM destructure\n  (lint failure).\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* fix: address PR #572 review (Chris Barber)\n\nTwo directional-routing regressions found in review:\n\n- knownNodes.ts scanNodesForSubscription: the reconstruct-merge guard was\n  `!node.url || node.shard === undefined`, but on an UNSHARDED cluster every\n  real decoded record has shard === undefined, so mergeReconstructedNode ran\n  over real records and reverted a freshly-decoded `replicates` to a stale\n  in-memory value during a copyApply base-copy reload (harper-pro#489) —\n  dropping user-db records for a peer that widened, over-connecting to one\n  that narrowed. Gate strictly on `!node.url`: a real record always has a\n  url, so only true reconstruct descriptors are merged.\n\n- replicationConnection.ts dynamic send-authority gate: used a strict\n  `sub.source === thisNode && sub.database === databaseName`. A\n  full-replication neighbor's directional self-record advertises\n  `receivesFrom: [{ source }]` with NO database (wildcard), so once a node\n  was opted-in, its full-replication neighbors' per-database subscriptions\n  were rejected (close 1008) whenever the sender fell to the dynamic gate.\n  Delegate to routeEntriesIncludePeer (absent source/database = wildcard),\n  matching the receive-side gate.\n\n- Adds an integration test driving an opted-in full-replication neighbor\n  through the dynamic send path.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: KrAIs <kris@harperdb.io>\nCo-authored-by: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-07-15T02:01:17Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/0b49587f56d4bf6fb55703c0818b47ee2af610cf"
        },
        "date": 1784112962320,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.41,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.79,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.64,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.79,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.77,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 26.94,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 57.85,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 128.53,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 53.08,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "730a862836c3eb6b398d16e8f87093715914ecea",
          "message": "feat: Sync Core (#586)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-15T15:01:47Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/730a862836c3eb6b398d16e8f87093715914ecea"
        },
        "date": 1784199888960,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.4,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.99,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.4,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.17,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.68,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 40,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 81.42,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 48.09,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 150.08,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "6c539c3faed46451987a4468cae49f9b375e36a6",
          "message": "Release v5.2.0-alpha.6",
          "timestamp": "2026-07-17T00:34:03Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/6c539c3faed46451987a4468cae49f9b375e36a6"
        },
        "date": 1784285613528,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.69,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.96,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.14,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.02,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.07,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 16.36,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 31.53,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 91.28,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 34.69,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "57047faf6419b0073d8d2149017e046a87191286",
          "message": "fix: rename replication log redaction from registryAuth to credentials (#583)\n\nCore PR harper#1797 reshapes deploy_component's credential field from\nregistryAuth to credentials. logRedaction.ts masked tokens by keying on\noperation.registryAuth, so after that rename the mask would silently stop\nmatching anything.\n\nCo-authored-by: Claude Sonnet <noreply@anthropic.com>",
          "timestamp": "2026-07-17T20:08:31Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/57047faf6419b0073d8d2149017e046a87191286"
        },
        "date": 1784371825851,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.33,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.87,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.98,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.65,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.64,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 19.65,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 42.78,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 128.55,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 44.1,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "57047faf6419b0073d8d2149017e046a87191286",
          "message": "fix: rename replication log redaction from registryAuth to credentials (#583)\n\nCore PR harper#1797 reshapes deploy_component's credential field from\nregistryAuth to credentials. logRedaction.ts masked tokens by keying on\noperation.registryAuth, so after that rename the mask would silently stop\nmatching anything.\n\nCo-authored-by: Claude Sonnet <noreply@anthropic.com>",
          "timestamp": "2026-07-17T20:08:31Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/57047faf6419b0073d8d2149017e046a87191286"
        },
        "date": 1784458269534,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.13,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.06,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.11,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.72,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.7,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 17.53,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 34.31,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 117,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 47,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "11297922f796269041e695279cc5c73db56c4283",
          "message": "feat: Sync Core (#595)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-20T08:12:40Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/11297922f796269041e695279cc5c73db56c4283"
        },
        "date": 1784546555812,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.91,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.25,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.5,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.63,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.48,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 30.61,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 69.39,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 122.5,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 48.34,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "39afbc461fcd7c2ca5ed65a5de5c35319c1da30f",
          "message": "chore(deps): update all non-major dependencies",
          "timestamp": "2026-07-21T02:11:13Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/39afbc461fcd7c2ca5ed65a5de5c35319c1da30f"
        },
        "date": 1784631845588,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.35,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 8.76,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.26,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.87,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.79,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 16.44,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 32.01,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 39.75,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 131.25,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "59b41f014d01ea692a520edce982928bc9f7e4bc",
          "message": "Release v5.2.0-beta.2",
          "timestamp": "2026-07-22T02:53:27Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/59b41f014d01ea692a520edce982928bc9f7e4bc"
        },
        "date": 1784718218707,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.58,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.89,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.78,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.47,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 24.7,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 15.57,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 41.14,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 120.76,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 47.61,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "64439476c7cc3e6c73ab612f04c0f0b820be4a91",
          "message": "build(core): pick up the replication resume-cursor blocking-write fix\n\nPoints the core submodule at the fix for the apply loop's resume-cursor\nwrite, which blocked the worker event loop for up to 101s under RocksDB\nwrite stall and got the subscription torn down by the sender's receive\nwatchdog.\n\nRefs #603\n\nCo-Authored-By: Claude Opus <noreply@anthropic.com>",
          "timestamp": "2026-07-21T17:37:19Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/64439476c7cc3e6c73ab612f04c0f0b820be4a91"
        },
        "date": 1784804908119,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.33,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.93,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.31,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.13,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.86,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 33.4,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 68.52,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 182.07,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 60.1,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "86f2955e70031e19a793d2f6420acb7a384409cf",
          "message": "feat: Sync Core (#607)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-23T14:53:24Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/86f2955e70031e19a793d2f6420acb7a384409cf"
        },
        "date": 1784891222135,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.14,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.21,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.73,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 35.23,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 45.58,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 39.56,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 84.76,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 225.4,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 77.79,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "86f2955e70031e19a793d2f6420acb7a384409cf",
          "message": "feat: Sync Core (#607)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-23T14:53:24Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/86f2955e70031e19a793d2f6420acb7a384409cf"
        },
        "date": 1784977105795,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.58,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 36.59,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 41.38,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 47.28,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 68.31,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 47.81,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 100.06,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 226.63,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 89.14,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "86f2955e70031e19a793d2f6420acb7a384409cf",
          "message": "feat: Sync Core (#607)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-23T14:53:24Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/86f2955e70031e19a793d2f6420acb7a384409cf"
        },
        "date": 1785063296309,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.84,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.22,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.53,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.66,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 41.84,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 28.93,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 67.35,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 152.04,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 45.76,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1aa440f8c89338e49e89a8468e536c862acb2bfe",
          "message": "feat: Sync Core (#610)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-07-27T04:30:32Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/1aa440f8c89338e49e89a8468e536c862acb2bfe"
        },
        "date": 1785151614752,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.73,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.99,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.61,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.34,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.57,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 36.26,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 79.28,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 154.75,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 50.31,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "162fb5f496b34af9a96cb88ebf76d4b82b762d47",
          "message": "chore(deps): update pin digests (#620)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-27T17:49:10Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/162fb5f496b34af9a96cb88ebf76d4b82b762d47"
        },
        "date": 1785237131251,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.09,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.57,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.96,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.5,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.85,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 41.71,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 86.14,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 128.01,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 49.52,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "e01bc06e4eb4e91d4911d03d32d4821f38410bbd",
          "message": "fix(test): address review feedback on static redeploy regression anchor\n\n- ESM-safe fallback for import.meta.dirname (was CJS-only module.path)\n- Assign started cluster nodes by index (not push) so origin/replica\n  identity survives even if the two startHarper calls resolve out of\n  order, while still recording partially-started nodes for teardown\n- Guard test 3 against test 2 having failed before setting ctx.snapshots\n- Assert the replica's redeployed pages are actually 200 after its\n  restart, not just fetched and logged (restart:true test previously\n  proved nothing about the routes it claims to fix)\n- Move the suite to the top of the file, utility functions below\n  (function declarations hoist) per review feedback\n- Raise hook/test timeouts to clear the worst-case retry/poll budgets\n  used inside them, so a legitimately-slow cluster fails with the\n  helper's own descriptive error instead of a generic node:test timeout\n\nAddresses gemini-code-assist, claude, dawsontoth, and the pending\nself-review's feedback on #614.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-28T11:38:53Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e01bc06e4eb4e91d4911d03d32d4821f38410bbd"
        },
        "date": 1785323854206,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.97,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.99,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.3,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 41.84,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 44.54,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 37.59,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 76.46,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 56.23,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 143.7,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "63e0e1c469b58d69cefd5c57c68c4d27e890c1ec",
          "message": "Release v5.2.0-beta.3",
          "timestamp": "2026-07-29T12:39:17Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/63e0e1c469b58d69cefd5c57c68c4d27e890c1ec"
        },
        "date": 1785409667945,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.31,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.72,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.16,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.87,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.81,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 35.26,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 74.27,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 180.21,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 56.12,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "41d4401564f6a4b4134511ad21024a7793810de4",
          "message": "Release v5.2.0-beta.4",
          "timestamp": "2026-07-31T03:37:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/41d4401564f6a4b4134511ad21024a7793810de4"
        },
        "date": 1785496660154,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.22,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.48,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.6,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.14,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.74,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 22.48,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 49.68,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 58.48,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 219.42,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "57f28f9cb719fd79c7ee3bef6fe5ee229573baa9",
          "message": "Release v5.2.0",
          "timestamp": "2026-08-01T02:10:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/57f28f9cb719fd79c7ee3bef6fe5ee229573baa9"
        },
        "date": 1785581729944,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.35,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.69,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.47,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.37,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.95,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 40.78,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 82.41,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 56.88,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 133.15,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "57f28f9cb719fd79c7ee3bef6fe5ee229573baa9",
          "message": "Release v5.2.0",
          "timestamp": "2026-08-01T02:10:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/57f28f9cb719fd79c7ee3bef6fe5ee229573baa9"
        },
        "date": 1785668201576,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.47,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.94,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.02,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 17.81,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.61,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 45.83,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 95.04,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 231.09,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 62.66,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "57f28f9cb719fd79c7ee3bef6fe5ee229573baa9",
          "message": "Release v5.2.0",
          "timestamp": "2026-08-01T02:10:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/57f28f9cb719fd79c7ee3bef6fe5ee229573baa9"
        },
        "date": 1785758089421,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 37.3,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 19.94,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 22.48,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 98,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 87.8,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 71.02,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 139.92,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 547.33,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 225.06,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24aca7f581b44690162e72b3c1d293d67087eebb",
          "message": "feat: Sync Core (#639)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-08-03T12:08:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/24aca7f581b44690162e72b3c1d293d67087eebb"
        },
        "date": 1785842431044,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.3,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.17,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 12.88,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.02,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 22.04,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 46.25,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 93.04,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 96.62,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 223.31,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Nathan Heskew",
            "username": "heskew",
            "email": "nathan@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0042b84b8bea75314e41f9c9a68243c7aae86165",
          "message": "Merge pull request #625 from HarperFast/ci/bump-ai-review-prompts-224c2ad\n\nchore(ci): bump ai-review-prompts to 224c2ad (#80 week-of-07-20 calibration)",
          "timestamp": "2026-08-04T18:10:19Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/0042b84b8bea75314e41f9c9a68243c7aae86165"
        },
        "date": 1785928953416,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.78,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 8.13,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.65,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 49.93,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 58.13,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 59.49,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 118.69,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 311.06,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 115.66,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "dcfd505bb675f0ddc6ac5ae5f66525c3959477b4",
          "message": "ci: fix retry.sh unbound-variable edge case, raise integration job budgets\n\nIndependent pre-push review found two issues:\n- retry.sh read $1 as the label before checking $#, so a zero-arg call\n  hit bash's \"unbound variable\" error under set -u instead of the\n  intended usage diagnostic. Check $# first.\n- run-integration-tests/run-cluster-tests kept their pre-existing\n  15-minute timeout even though each now runs two sequential retry.sh\n  calls that can burn up to 3 minutes of backoff apiece before\n  succeeding on the last attempt. Raise both to 25 minutes.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-30T16:00:42Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/dcfd505bb675f0ddc6ac5ae5f66525c3959477b4"
        },
        "date": 1786015692142,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.53,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 12.56,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 73.21,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 80.01,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 59.7,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 110.2,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 207.43,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 345.85,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "31ffba8b650eec827dda8752e16cf92cdcc5583e",
          "message": "Clarify audit-tail churn test coverage\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>",
          "timestamp": "2026-08-06T19:24:43Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/31ffba8b650eec827dda8752e16cf92cdcc5583e"
        },
        "date": 1786099916241,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.49,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.94,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.65,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 61.63,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 52.55,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 62.12,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 130.78,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 401.61,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 77.3,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "2aed45a9628f407926a891d49d7c6dc08b47af43",
          "message": "Release v5.2.1",
          "timestamp": "2026-08-07T19:48:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/2aed45a9628f407926a891d49d7c6dc08b47af43"
        },
        "date": 1786185491261,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.57,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.78,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 12.99,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 55.86,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 65.39,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 47.92,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 99.88,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 115.66,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 241.62,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "2aed45a9628f407926a891d49d7c6dc08b47af43",
          "message": "Release v5.2.1",
          "timestamp": "2026-08-07T19:48:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/2aed45a9628f407926a891d49d7c6dc08b47af43"
        },
        "date": 1786359680992,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.07,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 8.5,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.82,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 55.15,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 60.87,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 55.26,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 115.32,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 422.1,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 90.76,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "2aed45a9628f407926a891d49d7c6dc08b47af43",
          "message": "Release v5.2.1",
          "timestamp": "2026-08-07T19:48:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/2aed45a9628f407926a891d49d7c6dc08b47af43"
        },
        "date": 1786445323517,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.51,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 8.51,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.11,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 54.49,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 60.91,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 46.04,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 99.65,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 101.16,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 299.53,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ea47bc7c9e4cdb783980150bc8c6cddfcb2dc5bb",
          "message": "chore(deps): update all non-major dependencies (#680)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-11T22:49:26Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ea47bc7c9e4cdb783980150bc8c6cddfcb2dc5bb"
        },
        "date": 1786532041005,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.61,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.33,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.17,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 59.05,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 64.48,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 56.06,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 121.47,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 318.98,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 80.25,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "26f3c3dbf523b52a729e8d5fb142b1c5b87ac649",
          "message": "feat: Sync Core (#689)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-08-12T22:50:35Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/26f3c3dbf523b52a729e8d5fb142b1c5b87ac649"
        },
        "date": 1786618507595,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.34,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.32,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.98,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 50.99,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 58.59,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 68.58,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 138.81,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 393.21,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 89.6,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "550d224520e488cec6f8c7f8cf4f0ba41d47979e",
          "message": "Release v5.2.2",
          "timestamp": "2026-08-14T02:24:23Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/550d224520e488cec6f8c7f8cf4f0ba41d47979e"
        },
        "date": 1786704903501,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.75,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 8.05,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.27,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 56.58,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 82.9,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 69.47,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 135.29,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 330.92,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 103.7,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "550d224520e488cec6f8c7f8cf4f0ba41d47979e",
          "message": "Release v5.2.2",
          "timestamp": "2026-08-14T02:24:23Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/550d224520e488cec6f8c7f8cf4f0ba41d47979e"
        },
        "date": 1786789856935,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.53,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.45,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.77,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 47.3,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 50.26,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 44.11,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 90.74,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 205,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 78.89,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "550d224520e488cec6f8c7f8cf4f0ba41d47979e",
          "message": "Release v5.2.2",
          "timestamp": "2026-08-14T02:24:23Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/550d224520e488cec6f8c7f8cf4f0ba41d47979e"
        },
        "date": 1786876564256,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.92,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 15.64,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 17.91,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 50.38,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 70.72,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 45.01,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 116.9,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 70.73,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 323.08,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "540b353f55a1869347e37a02c01c98e951a7a17c",
          "message": "feat: Sync Core (#705)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-08-17T02:18:56Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/540b353f55a1869347e37a02c01c98e951a7a17c"
        },
        "date": 1786963127958,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.82,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 8.71,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 12.76,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 45.98,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 52.04,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 45.7,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 91.95,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 224.74,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 85.03,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0e27cb2ae0f8f6e554459ef872e9bd0fb09d2fe9",
          "message": "Add companion-check workflow: coordinated PRs auto-merge once their harper companion lands (#704)\n\n* ci: companion-check gate for PRs dependent on companion PRs (e.g. harper core)\n\nAdds a workflow posting a companion-check commit status driven by\nDepends-on: markers in PR bodies, so a coordinated harper-pro PR can be\napproved and armed for auto-merge, then merge automatically once its\nharper companion lands. Merging such a PR fires the existing sync_core\nrepository_dispatch so the core pointer is re-pointed at harper main\npromptly instead of at the nightly run.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* ci: harden companion-check per cross-model review\n\nFail closed on unparseable markers, support repo#N shorthand, bound and\ndedupe refs, isolate per-dep/per-PR errors, restrict the cross-repo\ntoken to same-org refs, guard sweep/event races, and skip no-marker PRs\nin the cron sweep.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* ci: fail closed on partial markers, heal statuses in sweep, harden sync\n\nRound-2 review fixes matching the documentation-repo copy, plus\nharper-pro-specific ones: split the closed-event concurrency group so an\nedit to a merged PR cannot cancel a pending sync_core dispatch, drop the\ndead case variant in the normalize-core condition, and make Sync Core\nreset core's branch tracking to main so a merged core:set-branch\noverride cannot wedge the nightly or dispatched sync. Adds the\nself-contained node test harness for the embedded script.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* ci: run companion-check tests in runLinter; hedge not-found diagnostic\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* ci: definitive 404s fail closed; align normalize grammar; guard sync reset to main\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* test: stateful script-block extraction and per-scenario fetch isolation (review feedback)\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-18T02:44:53Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/0e27cb2ae0f8f6e554459ef872e9bd0fb09d2fe9"
        },
        "date": 1787049468679,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.4,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.64,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.26,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 63.99,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 73.6,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 46.58,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 94.97,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 95.72,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 378.17,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "23f3f46d5e252e63ed4116ff62f07b822ec72390",
          "message": "Release v5.2.3",
          "timestamp": "2026-08-19T02:09:53Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/23f3f46d5e252e63ed4116ff62f07b822ec72390"
        },
        "date": 1787135931094,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.7,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.25,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 15.45,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 57.49,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 65.56,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 52.56,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 103.19,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 265.34,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 109.69,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lavinia",
            "username": "ldt1996",
            "email": "lavinia@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "84403ffb6bf2b9da23afc9ff120fa636e15f4a1f",
          "message": "fix(replication): fail loud on oversized frame, with backoff escalation and copy-batch capping (#713)",
          "timestamp": "2026-08-20T04:09:06Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/84403ffb6bf2b9da23afc9ff120fa636e15f4a1f"
        },
        "date": 1787222425757,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.15,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 16.53,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 18.28,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.4,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.57,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 26.73,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 50.37,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 134.01,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 272.02,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "bc55bf26a54a1e2cd7ba5204014f31e9551bad4a",
          "message": "Release v5.2.4",
          "timestamp": "2026-08-20T21:15:15Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/bc55bf26a54a1e2cd7ba5204014f31e9551bad4a"
        },
        "date": 1787308703193,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.84,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 12.9,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 15.27,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 47.34,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 53.76,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 50.9,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 102.04,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 109.01,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 233.58,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2a193fab1840bbe9b11c8e6a43c471d6b72406d",
          "message": "Stabilize copy-gap cursor banking regression coverage (#739)\n\n* Stabilize copy-gap cursor banking regression\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Update copy-gap workflow guard after suite rename\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n---------\n\nCo-authored-by: GPT-5 Codex <noreply@openai.com>",
          "timestamp": "2026-08-21T22:01:39Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d2a193fab1840bbe9b11c8e6a43c471d6b72406d"
        },
        "date": 1787394822387,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.02,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 8.4,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.64,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 44.99,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 46.52,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 104.24,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 49.13,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 100.89,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 310.39,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2a193fab1840bbe9b11c8e6a43c471d6b72406d",
          "message": "Stabilize copy-gap cursor banking regression coverage (#739)\n\n* Stabilize copy-gap cursor banking regression\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Update copy-gap workflow guard after suite rename\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n---------\n\nCo-authored-by: GPT-5 Codex <noreply@openai.com>",
          "timestamp": "2026-08-21T22:01:39Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d2a193fab1840bbe9b11c8e6a43c471d6b72406d"
        },
        "date": 1787481020674,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.32,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.38,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.43,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 48.11,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 60.59,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 48.47,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 101.32,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 204.79,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 78.88,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2a193fab1840bbe9b11c8e6a43c471d6b72406d",
          "message": "Stabilize copy-gap cursor banking regression coverage (#739)\n\n* Stabilize copy-gap cursor banking regression\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Update copy-gap workflow guard after suite rename\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n---------\n\nCo-authored-by: GPT-5 Codex <noreply@openai.com>",
          "timestamp": "2026-08-21T22:01:39Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d2a193fab1840bbe9b11c8e6a43c471d6b72406d"
        },
        "date": 1787568017626,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.76,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.3,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.3,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 20.3,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 35.68,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 43.79,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 89.28,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 194.83,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 76.12,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "045370ca2fab6f2ae46874b3992ad7d81a3267f9",
          "message": "Release v5.2.5",
          "timestamp": "2026-08-25T05:23:38Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/045370ca2fab6f2ae46874b3992ad7d81a3267f9"
        },
        "date": 1787654297426,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.35,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 23.1,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 25.8,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.74,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.38,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 66.45,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 126.18,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 254.06,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 75,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "546ec7bcc37f58a56cc430966cdf59736d37f9bb",
          "message": "feat: Sync Core (#765)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-08-25T23:32:10Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/546ec7bcc37f58a56cc430966cdf59736d37f9bb"
        },
        "date": 1787741050311,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.41,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.08,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.32,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 50.52,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 60.06,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 71.31,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 130.41,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 257.84,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 118.67,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fe108481ad21103b4b2dffbe41c357d9e204b656",
          "message": "Route dependency-manifest reviews to a single code owner (#758)\n\n* Route dependency-manifest reviews to a single code owner\n\nGitHub auto-requests @HarperFast/developers when a PR is opened, so a\ndependency bump lands in every team member's review queue for a lockfile\ndiff. Scope package.json and package-lock.json to one owner; the last\nmatching pattern wins, so everything else still routes to the team.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Anchor dependency CODEOWNERS patterns\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>\nCo-authored-by: GPT-5 Codex <noreply@openai.com>",
          "timestamp": "2026-08-26T11:57:10Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/fe108481ad21103b4b2dffbe41c357d9e204b656"
        },
        "date": 1787839038279,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 4.91,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 8.23,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.35,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 51.42,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 61.02,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 47.36,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 94.33,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 88.37,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 203.51,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Nathan Heskew",
            "username": "heskew",
            "email": "nathan@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d792a44a51ed09ca5b888065d709e4e846f040dd",
          "message": "ci: adopt ai-review-prompts fleet defaults and new review lenses (#766)\n\n* ci: adopt ai-review-prompts fleet defaults and new review lenses\n\nBump every ai-review-prompts pin to 4632c5d: claude-sonnet-5 model,\n--effort xhigh, 96-turn review budget (issue-to-pr 100), 30m timeouts\n(#89), the sibling-implementations and cannot-fail-test lenses (#88),\nand the week-of-08-10/08-17 calibration prompt edits (#85/#87).\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n* ci: adopt ai-review-prompts #90 cost gates (pin be549ad) + ready_for_review trigger\n\nDraft PRs skip review until flipped ready (label still opts one in),\nmechanical diffs skip pre-run, reasoning effort scales with diff size\n(60/high, 1500/xhigh, else max), synchronize runs debounce 120s.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n* ci: admit ready_for_review on label-opted PRs in opt-in mode\n\nkriszyp review finding on the pin-bump PR: with *_ALWAYS_ON unset, the\ncaller gate admitted only labeled events, so a PR opted in by label\nwhile draft never resumed review when flipped ready — the event died at\nthe caller gate. Admit ready_for_review when the opt-in label is still\npresent.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n* ci: keep ineligible runs out of the review concurrency group\n\nkriszyp review finding: workflow-level cancel-in-progress fires before\njob if:, so in opt-in mode an ineligible event (a push, or a ready-flip\nwithout the opt-in label) cancels an in-flight label-triggered review\nand then skips — silently losing the requested review. Ineligible runs\nnow take a unique run_id group and can never cancel an eligible one;\neligible runs keep cancelling each other (the debounce contract).\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n* ci: only the provider's own label makes a labeled run eligible\n\nReview finding (Codex + kriszyp, independently): the eligibility\npredicate admitted every labeled event, so in opt-in mode an unrelated\nlabel applied mid-review joined the eligible concurrency group,\ncancelled the running review, and the replacement then failed the\nreusable's exact-label gate — no completed review. The same\nunrelated-label cancellation existed in always-on mode before this\nseries (any labeled event shared the group and authorize then skipped).\n\nThe labeled branch now requires the provider's own label, in both the\nconcurrency predicate and the review job gate, and unrelated-label\nevents are ineligible in both modes.\n\nEvent matrix (opt-in / always-on):\n- labeled(provider label): eligible / eligible — supersedes in-flight\n- labeled(other): ineligible / ineligible (was: cancelled + no review)\n- synchronize: ineligible / eligible\n- ready_for_review + label: eligible / eligible\n- ready_for_review, no label: ineligible / eligible\n- opened, reopened: ineligible / eligible\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n* ci: ready_for_review runs review but never cancels\n\nkriszyp follow-up finding: the label-opted ready_for_review event sat\nin the shared eligible concurrency group, so on a bot-authored PR it\ncould cancel the trusted labeler's in-flight review and then be\nrejected by author-based authorization — no completed review. The\ncancelling set (concurrency predicate) now excludes ready_for_review;\nthe running set (job gate) keeps it, so trusted-author ready-flips\nstill review, without the power to cancel. Revisit if the reusable\ngains persisted-label authorization.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n* ci: exclude ready_for_review from the always-on cancelling arm\n\nCodex follow-up on the ready-noncancelling fix: ready_for_review is a\nnon-labeled event, so the ALWAYS_ON arm of the concurrency predicate\nstill placed it in the shared cancelling group in always-on mode — a\nlabel-opted bot PR's ready-flip could cancel the labeler's in-flight\nreview and then fail author-based authorization. The cancelling set now\nexcludes ready_for_review in BOTH modes; the job gates are unchanged\n(ready-flips run review, in their own run_id group).\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01S94XethbGXpAb4DRKMD4kt\n\n---------\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-27T17:16:53Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d792a44a51ed09ca5b888065d709e4e846f040dd"
        },
        "date": 1787916382748,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.25,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.4,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.04,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 46.92,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 53.76,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 45.9,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 90.6,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 200.17,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 69.6,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kyle Bernhardy",
            "username": "kylebernhardy",
            "email": "kyle@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cc5f7cf848bf34fe90bb9b1a0b2f33c0ac09b542",
          "message": "Prevent full-copy integration tests from leaking nodes (#778)\n\n* Always stop full-copy test nodes\n\n* Guard partial full-copy test starts",
          "timestamp": "2026-08-28T22:14:16Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cc5f7cf848bf34fe90bb9b1a0b2f33c0ac09b542"
        },
        "date": 1787989693246,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.16,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.86,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.74,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.33,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.94,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 36.38,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 76.53,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 164.64,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 59.66,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kyle Bernhardy",
            "username": "kylebernhardy",
            "email": "kyle@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cc5f7cf848bf34fe90bb9b1a0b2f33c0ac09b542",
          "message": "Prevent full-copy integration tests from leaking nodes (#778)\n\n* Always stop full-copy test nodes\n\n* Guard partial full-copy test starts",
          "timestamp": "2026-08-28T22:14:16Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cc5f7cf848bf34fe90bb9b1a0b2f33c0ac09b542"
        },
        "date": 1788076214258,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.15,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.22,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.41,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.99,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 23.33,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 46.5,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 94.83,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 145.25,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 61.96,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kyle Bernhardy",
            "username": "kylebernhardy",
            "email": "kyle@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cc5f7cf848bf34fe90bb9b1a0b2f33c0ac09b542",
          "message": "Prevent full-copy integration tests from leaking nodes (#778)\n\n* Always stop full-copy test nodes\n\n* Guard partial full-copy test starts",
          "timestamp": "2026-08-28T22:14:16Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cc5f7cf848bf34fe90bb9b1a0b2f33c0ac09b542"
        },
        "date": 1788163163046,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.43,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 8.64,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.96,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.38,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.1,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 40.48,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 83.77,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 186.85,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 56.68,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "kriszyp",
            "username": "kriszyp",
            "email": "34054+kriszyp@users.noreply.github.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "b15fceb459203063dcc013a7de2f79e372d60cc9",
          "message": "feat: Sync Core",
          "timestamp": "2026-08-31T07:25:48Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b15fceb459203063dcc013a7de2f79e372d60cc9"
        },
        "date": 1788249307601,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.06,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.38,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.98,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 19.03,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.64,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 46.55,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 93.4,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 194.09,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 61.7,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e506fcb4253dc123ffc6ef50168fbaa35d462094",
          "message": "Automerge workflow actions only, gate the rest (#702)\n\n* chore(renovate): automerge workflow actions only, gate the rest\n\nAutomerge is scoped to the github-actions manager because PR CI runs the\nworkflows. No PR-triggered job builds Dockerfile, Dockerfile-gpu or\nDockerfile-openshift, so a repo-wide automerge would have landed base-image\nbumps — including the fully-pinned nvidia/cuda runtime — on a suite that never\ncompiled the image.\n\nMajors, 0.x minors, and the load-bearing dependency list never automerge, in\nstep with harper's policy. rocksdb-js is disabled outright; its own release\nworkflow proposes it.\n\nThe root manifest stays disabled (those follow core), but matchFileNames is\nexact-path, so nested manifests under integrationTests/ remain managed — the\ndescription now says root manifest rather than implying all npm dependencies.\nmatchFiles was the removed spelling and worked only through Renovate's\nconfig-migration shim.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Gate Renovate automerge on exercised workflows\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Separate tested action updates from release workflows\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Align Renovate automerge with required checks\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Clarify Renovate gate ownership\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* Remove unit workflow from Renovate automerge\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>\nCo-authored-by: GPT-5 Codex <noreply@openai.com>",
          "timestamp": "2026-09-01T19:12:37Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e506fcb4253dc123ffc6ef50168fbaa35d462094"
        },
        "date": 1788335688852,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.47,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 6.69,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 7.67,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.72,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.25,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 45.16,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 89.88,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 74.98,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 145.01,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "72f1a6047180e77f118f39ce238e909e045a688d",
          "message": "feat: Sync Core (#808)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-03T07:27:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/72f1a6047180e77f118f39ce238e909e045a688d"
        },
        "date": 1788422765713,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.59,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 17,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 18.6,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 65.98,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 69.81,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 66.61,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 133.02,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 103.25,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 280.16,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6910ca55ac61b92c3292cadf62162e3095991560",
          "message": "feat: Sync Core (#811)\n\nCo-authored-by: harperfastaibot[bot] <280766738+harperfastaibot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-04T04:45:13Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/6910ca55ac61b92c3292cadf62162e3095991560"
        },
        "date": 1788509409110,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.81,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 39.81,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 45.09,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 75.79,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 94.73,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 69.42,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 148.01,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 86.45,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 415.53,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "52be6e3ea10ba22b3b1950104f5240a3aa233ab3",
          "message": "feat: Sync Core (#816)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-04T16:21:28Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/52be6e3ea10ba22b3b1950104f5240a3aa233ab3"
        },
        "date": 1788595292320,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.82,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.97,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 15.98,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 65.02,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 82.79,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 60.68,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 125.25,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 298.57,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 73.77,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "52be6e3ea10ba22b3b1950104f5240a3aa233ab3",
          "message": "feat: Sync Core (#816)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-04T16:21:28Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/52be6e3ea10ba22b3b1950104f5240a3aa233ab3"
        },
        "date": 1788681622715,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.94,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.97,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 15.01,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 66.18,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 73.81,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 61.34,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 131.95,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 288.4,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 96.96,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "52be6e3ea10ba22b3b1950104f5240a3aa233ab3",
          "message": "feat: Sync Core (#816)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-04T16:21:28Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/52be6e3ea10ba22b3b1950104f5240a3aa233ab3"
        },
        "date": 1788768727855,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.51,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 14.57,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 17.43,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 66.13,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 72.25,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 58.94,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 117.79,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 274.04,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 93.8,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "59e000f478fbcf575f4bb0ce7acd0355f3c987d1",
          "message": "Preserve origin record versions and transaction-log keys during replication (#812)\n\n* Apply the origin's record version and key it at the origin's log key on receive\n\nA replication frame carries two clocks and the receiver now adopts them\nseparately. The leading float64 is the origin's log key — the batch key its\nentries occupy in the origin's own transaction log — and the forwarded audit\nbytes carry the record's own version, which a cache fill sets from the source's\nlastModified rather than from its commit.\n\nThe receiver used to skip that header and put the entry's version on the apply\nevent as the transaction timestamp, so a peer filed the origin's write in its\ncopy of the origin's log at the source's clock. Leaf state looked right; a third\nnode resuming through that peer read cursors in a domain the relay's log no\nlonger used, and the receive-path resume cursor and the received-version\nwatermark were maxima over record versions rather than log positions.\n\nThe apply event now carries `timestamp` from the frame's log key and `version`\nfrom the entry, the sender frames transactions by the same log key, and both\nreceive-path cursors move with it. The frame key is validated before it can\nreach setTimestamp, a durable cursor or a status field: a value that is not a\nrepresentable date — including the sentinel a body too short to hold its own\nheader yields — closes the connection and leaves every cursor where it was.\n\nRefs #790\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01WMMWWeFsqFuKduJHNMP6ZY\n\n* Use txnLogKey for replicated log positions\n\n* Preserve RocksDB dual-clock audit heads\n\n* Keep copy replay in the log-key domain\n\n* Preserve LMDB subscription cursors\n\n* Update core dual-clock audit ref handling\n\n* Fail closed on invalid replication clocks\n\n* Update reviewed core dual-clock head\n\n* Update core after main rebase\n\n* Handle retained and expired dual-clock copy heads\n\n* Update core dual-clock identity handling\n\n* Distinguish expired copy heads from read failures\n\n* Update core origin-aware history handling\n\n* Update core after final main rebase\n\n* Update core dual-clock audit handling\n\n* Update core after formatting\n\n* Match copied audit heads by origin\n\n* Pin origin-aware audit head resolution\n\n---------\n\nCo-authored-by: Kris Zyp <kris@harperdb.io>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-07T12:51:51Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/59e000f478fbcf575f4bb0ce7acd0355f3c987d1"
        },
        "date": 1788854066279,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.46,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.98,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 12.88,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.04,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 18.86,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 60.59,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 123.11,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 186.31,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 58.66,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "54f49704c693c8d8f1116c78192e505c103c1d9f",
          "message": "Make `npm run build` exit 0 by declaring the types the code already depends on (#818)\n\n* build: make `npm run build` exit 0 (type-only)\n\n`tsc --project tsconfig.json` exited 2 on a clean checkout of main with 31 errors while\nstill emitting a complete dist/, so the build's exit code was not a usable success signal.\nThree families, all declaration gaps rather than code defects:\n\n- 17 TS2339 on the `ws` library's private `_socket`, which replication's keep-alive\n  watchdog and blob-send backpressure both read. Declared once as a replication-scoped\n  `ReplicationWebSocket = WebSocket & { _socket: Socket | null }` applied at the four\n  transport ingress boundaries, so all 17 reads type without per-site casts. (A\n  `declare module 'ws'` augmentation does not work: @types/ws exports the class via\n  `export =`, so the imported type is the class instance type, which an interface\n  augmentation cannot merge into.)\n- 4 TS2339 on `error.code` / `error.isHandled` in the socket 'error' handler, fixed by\n  annotating that one listener parameter.\n- 9 TS2345/TS2365 in analytics/profile.ts, where pprof-format declares sample fields as\n  `number | bigint`; asserted `as number`, the idiom the same function already uses.\n- 1 TS2550 for `Promise.withResolvers` in pinned core code; harper-pro's tsconfig had no\n  `lib`, so it defaulted to ES2022. Mirrors core/tsconfig.json's list, which already\n  carries ES2024.Promise for this exact call. `target` is unchanged.\n\nAlso adds a unit test pinning the `ws` internals the new type declares, and declares\n@types/ws directly (production code imports `ws`, but its types arrived transitively\nthrough the dev-only `mqtt`).\n\nZero runtime change: all 1033 emitted dist/ files are byte-identical to the pre-change\nbuild except the two touched sources' .js.map, whose mappings shift because erased\n`as`/annotation syntax moves source columns.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n* fix: address pre-push review findings\n\n- record the @types/ws root edge in package-lock.json (npm install --package-lock-only);\n  it resolved to the hoisted transitive copy, so package.json claimed a dependency the\n  lockfile's root entry did not\n- bound the ws contract test's socket waits: .mocharc.json sets timeout: 0, so a bind or\n  connect failure would have hung the whole unit suite instead of failing this file\n- correct the tsconfig comment (the lib list is TypeScript's default for target ES2022\n  plus ES2024.Promise, which is the reviewable fact; \"mirrors core\" is not) and the\n  test's header and one case title\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n* test: drop the ws contract test's settled-wait listeners\n\nonceOrFail left its 'error' listener attached after a successful wait, so a later socket\nfailure resolved into a no-op reject instead of surfacing.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n* refactor: keep ReplicationWebSocket file-local\n\nNothing outside replicationConnection.ts names the type, and an exported type under\nTypeStrip is a footgun: a value-shaped `import { ReplicationWebSocket }` typechecks but\nsurvives stripping and fails at runtime.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n* docs: name the functions instead of line numbers in the ws contract test header\n\nHead-side line numbers in replicationConnection.ts rot on its next edit.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n* docs: correct the ws contract test header's non-optional-read claim\n\n`sendAuditRecord`'s backpressure wait is not the only non-optional `_socket` read; the\nopen handlers' `unref()` are too.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n* test: guard the ws contract test's server close\n\nIf `before` fails before the server is constructed, an unguarded close() throws a\nTypeError over the real failure.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013CwEcEqeKKoP4WcxFXWPaB\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-09T03:56:48Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/54f49704c693c8d8f1116c78192e505c103c1d9f"
        },
        "date": 1788940284569,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.03,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.54,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 14.31,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.44,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 21.1,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 16.85,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 33.14,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 110.41,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 39.85,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "b21ee470ba810c7b523364132ece1970646d4133",
          "message": "Release v5.3.0-alpha.1",
          "timestamp": "2026-09-09T19:35:30Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b21ee470ba810c7b523364132ece1970646d4133"
        },
        "date": 1789026722242,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.23,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.16,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 12.42,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.22,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.6,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 39.97,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 82.19,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 59.8,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 149.88,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "056ecfd0130fa94226da45813e66825ddb745452",
          "message": "feat: Sync Core (#833)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-10T17:03:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/056ecfd0130fa94226da45813e66825ddb745452"
        },
        "date": 1789113093026,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.36,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 7.17,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 8.37,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.55,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 20.16,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 42.16,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 85.91,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 137.44,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 48.21,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "62c281155f8728b772d3628428c0f5cdb7c0c673",
          "message": "Run harper-pro's review-coverage check in enforce mode (#827)\n\n* Enforce cross-model review coverage on AI-authored PRs\n\nharper-pro had no review-coverage check at all, so the two-cross-model-review\npolicy was only visible on harper. Pin harper's public copy of the action by\nsha and run it in enforce mode.\n\nCoverage only: format_mode stays off, so this reports and gates the\n`Review-Coverage:` footer without also gating description structure.\n\nRuns on pull_request_target with a base-ref action pin, so a PR cannot edit the\ncheck that gates it; nothing from the PR is executed.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Keep the review-coverage check's published context and Renovate marker intact\n\nThe enforce flip rewrote this file's header and dropped two things harper-pro's\nmain has carried since #706: the job's `name:`, which is the published check\ncontext (`review-coverage` — without it the context becomes the job id,\n`coverage`), and the pin's trailing `# main` comment. Renovate's github-actions\nmanager takes the tracked ref from that comment and needs a single bare token,\nso the prose that replaced it left the pin as an unversioned reference: never\ntracked, never bumped. Both are restored.\n\nThe header keeps the new no-checkout invariant and states what the check\nactually validates, which the flip had replaced with Actions mechanics, and\nrecords why `edited` belongs in the trigger list.\n\nMerge ordering against HarperFast/harper#2552 moves to a `Depends-on:` marker in\nthe PR body, which holds the required `companion-check` status pending until the\ncompanion merges, rather than to a pin comment nothing enforces.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-11T22:01:06Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/62c281155f8728b772d3628428c0f5cdb7c0c673"
        },
        "date": 1789199263166,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.3,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 8.49,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.18,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.54,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.34,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 37.45,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 77.11,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 44.5,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 144.66,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "62c281155f8728b772d3628428c0f5cdb7c0c673",
          "message": "Run harper-pro's review-coverage check in enforce mode (#827)\n\n* Enforce cross-model review coverage on AI-authored PRs\n\nharper-pro had no review-coverage check at all, so the two-cross-model-review\npolicy was only visible on harper. Pin harper's public copy of the action by\nsha and run it in enforce mode.\n\nCoverage only: format_mode stays off, so this reports and gates the\n`Review-Coverage:` footer without also gating description structure.\n\nRuns on pull_request_target with a base-ref action pin, so a PR cannot edit the\ncheck that gates it; nothing from the PR is executed.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Keep the review-coverage check's published context and Renovate marker intact\n\nThe enforce flip rewrote this file's header and dropped two things harper-pro's\nmain has carried since #706: the job's `name:`, which is the published check\ncontext (`review-coverage` — without it the context becomes the job id,\n`coverage`), and the pin's trailing `# main` comment. Renovate's github-actions\nmanager takes the tracked ref from that comment and needs a single bare token,\nso the prose that replaced it left the pin as an unversioned reference: never\ntracked, never bumped. Both are restored.\n\nThe header keeps the new no-checkout invariant and states what the check\nactually validates, which the flip had replaced with Actions mechanics, and\nrecords why `edited` belongs in the trigger list.\n\nMerge ordering against HarperFast/harper#2552 moves to a `Depends-on:` marker in\nthe PR body, which holds the required `companion-check` status pending until the\ncompanion merges, rather than to a pin comment nothing enforces.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-11T22:01:06Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/62c281155f8728b772d3628428c0f5cdb7c0c673"
        },
        "date": 1789286160095,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.11,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.48,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 12.76,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 72.73,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 85.84,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 70.96,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 136.15,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 213.28,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 82.57,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "kriszyp",
            "username": "kriszyp",
            "email": "34054+kriszyp@users.noreply.github.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "f745f11fef631725841e24414e48363043259a9a",
          "message": "feat: Sync Core",
          "timestamp": "2026-09-13T07:17:42Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/f745f11fef631725841e24414e48363043259a9a"
        },
        "date": 1789373510955,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.2,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.98,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.96,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 67.48,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 83.67,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 54.86,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 131.88,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 55.3,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 321.09,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b03baa41b1ff75dc004770688b0582777fee3c15",
          "message": "Anchor the replication shared-status buffer so it survives its owning worker (#845)\n\n* Anchor the replication shared-status buffer so it survives its owning worker\n\ngetUserSharedBuffer frees its backing allocation once every ArrayBuffer view of\nit is garbage collected. The per-(database, peer) replication status buffer was\nread transiently everywhere on the main thread, so the owning HTTP worker held\nthe only durable view — the thread whose death the W1 connection truth\n(harper-pro#431) exists to survive. When that worker exited, the main thread\nstamped WORKER_EXIT_ERROR_CODE into a buffer nothing retained and dropped its\nview; the next GC freed it, and the next resolution returned a fresh zeroed\nbuffer. cluster_status then reported the link with no lastConnectionError and a\nzero receive watermark, back-pressure ratio, blob-failure count and recovery-fire\ncounters.\n\nThe main thread now anchors the buffer on the subscription entry, so the\nallocation's lifetime is the membership's: acquired at entry creation before the\nsubscribe is dispatched (so no worker can be its only resolver), topped up by\nreconcileWorkers for an entry created before its database had an audit store,\ncarried across a dead-owner reassignment rather than re-resolved, and released\nwith the entry.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Re-anchor every reconcile tick, and stop the retention test failing on GC timing\n\nReview follow-ups:\n- The reconcile now assigns entry.sharedStatus unconditionally. connectionReplicationMap\n  is keyed by URL, so a renamed peer (existingEntry.nodes is replaced in place) or a\n  dropped-and-recreated database resolves a different buffer; anchoring only when absent\n  left the entry pinning a dead allocation while the live buffer had only the worker's\n  view. The view is allocated on that line either way, so this costs nothing.\n- The unit test observes the unanchored drop over several collection rounds and skips\n  rather than fails when V8 keeps the temporary alive, and covers database separation as\n  well as peer separation. Its header records that the freeing behavior is RocksDB's;\n  LMDB keeps user shared buffers on the env for its lifetime.\n- Trimmed the added comments back to the invariants.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Anchor on the existing-entry path too, and prefer a fresh resolve over the carried one\n\nTwo gaps the previous round left:\n\n- A subscription created for a database that is not local yet (the leader/clone\n  bootstrap at onDatabase) anchored nothing, so the worker that receives DB_SCHEMA and\n  creates the audit store became the buffer's only holder until the next 5s reconcile\n  tick. A worker death in that window freed the allocation, and stampWorkerExitDown then\n  declined to stamp the re-minted buffer because its state no longer reads CONNECTED —\n  losing the exit code as well as the watermark cloneNode/syncMonitor reads for copy\n  completion and its stall deadline. onDatabase now anchors on the existing-entry path,\n  which runs again as soon as the table appears.\n- The dead-owner reassignment preferred the carried anchor over a fresh resolve, so a\n  peer renamed while its worker was down anchored the old name's buffer. The carried\n  reference is now the fallback: it still keeps the outgoing allocation alive across the\n  gap, while the resolve decides which buffer the entry owns.\n\nAlso scopes the unit test's --expose_gc flag back off after capturing the collector, so\nthe rest of the mocha process is unaffected.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Trim the added comments to the contract they state\n\nThird review round's remaining item. Keeps the one non-obvious fact per site — the\nengine frees a user shared buffer when its last view goes, so the field is what keeps\nit — and drops the narration of the statements below it.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Stop the acquisition comment claiming a guarantee the code does not make\n\nThe comment said the worker is never the sole holder; it is, for a database the main\nthread cannot see yet. Names that case instead.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-15T03:49:32Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b03baa41b1ff75dc004770688b0582777fee3c15"
        },
        "date": 1789458954182,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.36,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 18.81,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 21.7,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 49.96,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 48.27,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 48.4,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 101.24,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 144.73,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 54.19,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e78ae4f580307a59a4bb2e87a2130acd0840da32",
          "message": "feat: Sync Core (#851)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-16T07:26:12Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e78ae4f580307a59a4bb2e87a2130acd0840da32"
        },
        "date": 1789545370766,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.61,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.32,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.32,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 51.02,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 62.11,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 42.07,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 88.92,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 59.4,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 194.99,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dda51e0f72653a19cc2ab898fffc48edf43cf3a7",
          "message": "feat: Sync Core (#864)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-17T07:26:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/dda51e0f72653a19cc2ab898fffc48edf43cf3a7"
        },
        "date": 1789632025964,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.11,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.18,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 17.22,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 23.95,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.16,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 30.57,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 59.09,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 50.67,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 111.8,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "98db28bd95246262df4b0b36aa1e6d355992f70a",
          "message": "feat: Sync Core (#867)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-18T07:25:28Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/98db28bd95246262df4b0b36aa1e6d355992f70a"
        },
        "date": 1789718228952,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.36,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 12.07,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.39,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.61,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.53,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.09,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 45.88,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 152.11,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 49.86,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8b570b7db8958a54ac1ccc5de156782fe58ecde5",
          "message": "feat: Sync Core (#873)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-19T07:22:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/8b570b7db8958a54ac1ccc5de156782fe58ecde5"
        },
        "date": 1789804565306,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.31,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 12.05,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.5,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 28.21,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.05,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.42,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 62.47,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 183.77,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 39.26,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0265e8cfe333eddf547f2398bad859d87c7742f3",
          "message": "feat: Sync Core (#877)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-20T07:23:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/0265e8cfe333eddf547f2398bad859d87c7742f3"
        },
        "date": 1789890960356,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.98,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 15.62,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 19.71,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.35,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 28.61,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.44,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 45.55,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 148.51,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 45.89,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ada41726ad767f870445e292e31af69ecfd5814e",
          "message": "feat: Sync Core (#880)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-21T07:35:27Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ada41726ad767f870445e292e31af69ecfd5814e"
        },
        "date": 1789978125588,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.4,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.48,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.3,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 22.9,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 29.02,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 22.52,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 44.48,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 52.6,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 132.33,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e98500b549b5ad377dda65ad65478a19fc98b370",
          "message": "feat: Sync Core (#892)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-22T07:26:06Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e98500b549b5ad377dda65ad65478a19fc98b370"
        },
        "date": 1790063935111,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.9,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 17.68,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 20.21,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 23.42,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 33.96,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 22.96,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 44.65,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 48.79,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 138.81,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cc99c865a5e4a5897a3b00de431ddfd4c8f08ade",
          "message": "feat: Sync Core (#896)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-23T07:26:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cc99c865a5e4a5897a3b00de431ddfd4c8f08ade"
        },
        "date": 1790150351648,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.22,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.07,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.15,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 23.86,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 22.73,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 21.91,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 43.12,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 145.91,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 46.25,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6eaefe5b7a9e8991e6531f0c03f3d7a1224fccd5",
          "message": "feat: Sync Core (#900)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-24T07:26:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/6eaefe5b7a9e8991e6531f0c03f3d7a1224fccd5"
        },
        "date": 1790236764748,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.94,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.95,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.12,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.59,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.89,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.01,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 49.21,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 152.55,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 48.96,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e81a8dee9357db8d27b0d2b0b582d1bc95663a95",
          "message": "feat: Sync Core (#905)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-25T07:27:42Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e81a8dee9357db8d27b0d2b0b582d1bc95663a95"
        },
        "date": 1790323244806,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 13.44,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.53,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 15.46,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.55,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 27.31,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.33,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 48.26,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 117.78,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 50.75,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@harperdb.io"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5bcdccae84747c9093f3bd8caf1fb4066bc64971",
          "message": "Fail an unanswered replicated operation instead of waiting forever, and stop forwarding the user's refresh token (#915)\n\n* fix(replication): settle every peer of a replicated operation, and stop forwarding hdb_user\n\nA replicated deploy_component whose peer never answered held the origin's\noperation, its deployment row and its own restart until the peer was\nrestarted, and nothing was logged at the default level.\n\nsendOperationToNode now settles through one deadline that runs from\nbefore the connection opens, and rejects when the connection closes\nbefore an answer, saying the operation's outcome there is unknown. It\nsettles through the session's promise with then() rather than adopting\nit, which had left its own deadline dead once the socket opened.\nreplicateOperation forwards a caller's timeoutMs (core passes one for\ndeploys) and warns for every failed peer with only the operation name,\nnode and reason. A peer whose answer is ready after its connection closed\nwarns instead of dropping it silently.\n\nThe forwarded operation no longer carries the sender's hdb_user: the\nreceiver replaces it with the connection's node identity, so the user\nrecord and its refresh_token were only ever logged at debug on both\nends. redactOperationForLog masks it for older senders and now covers\nevery field core's operation log drops.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Let an answer read with the connection's close win over the close\n\nThe close listener rejected synchronously, ahead of the microtask that\nsettles an answer read in the same turn, so a peer that answered and\nclosed at once was recorded as not answering. The close now rejects\nafter the turn's microtasks.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Pin the timer-range clamp with a test; trim test headers to what they cover\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Give the sendOperationToNode tests their own sinon sandbox\n\nRestoring the default sandbox replays fakes other files left on it.\nreceiveWatchdog.test.mjs spies on the fake setTimeout and restores that\nspy directly, so a later default-sandbox restore reinstalls the dead fake\nglobally and every later real timer in the run never fires.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Guard the operation-answer paths against a request that is not an object\n\nReview feedback: a malformed OPERATION_REQUEST whose body is not an object\nthrew again from its own error answer and closed the connection, and the\nundelivered-answer warn read request.operation unguarded.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Pin the malformed OPERATION_REQUEST answer with a test; name the undelivered one\n\nReview feedback: a body that is not an object is answered with an error and\nthe connection stays open, and an answer ready after the close is dropped\nwithout a throw. Both cases closed the connection with 1011 before ac30a8a.\nThe undelivered-answer warn now reads \"An operation\" rather than \"undefined\"\nwhen the request had no operation name.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Keep an already-started node reachable for teardown if the second fails to start\n\nReview feedback: ctx.nodes was assigned only after both nodes started, so a\nsecond startHarper that threw left the first running with nothing to stop it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-25T22:42:59Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/5bcdccae84747c9093f3bd8caf1fb4066bc64971"
        },
        "date": 1790409260893,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.25,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.79,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.5,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 23.88,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 28.08,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 22.79,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 56.52,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 132.28,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 47.34,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6f3ee94349e6c96a0dca4b61a146e5d17fe68a83",
          "message": "feat: Sync Core (#923)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-27T07:24:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/6f3ee94349e6c96a0dca4b61a146e5d17fe68a83"
        },
        "date": 1790495787877,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.14,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 12.2,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.3,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.27,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.19,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.76,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 46.74,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 141.21,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 46.76,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cb9b1cdff0e4e5e6ea00f8d6ddcad3bb9496286b",
          "message": "feat: Sync Core (#934)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-28T07:42:13Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cb9b1cdff0e4e5e6ea00f8d6ddcad3bb9496286b"
        },
        "date": 1790583056143,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.68,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 15.5,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 19.09,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.25,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 22.83,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 19.89,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.04,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 138.73,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 42.82,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ba08fc06d9de81392d3208d6a51fc71371ef9386",
          "message": "feat: Sync Core (#941)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-29T07:30:47Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ba08fc06d9de81392d3208d6a51fc71371ef9386"
        },
        "date": 1790668976728,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.33,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 19.13,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 21.93,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 18.39,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 19.57,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 44.12,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 93.91,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 216.23,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 58.4,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b86f72d662b4d043825d13bc358f9b432964cf23",
          "message": "feat: Sync Core (#951)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-09-30T07:31:46Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b86f72d662b4d043825d13bc358f9b432964cf23"
        },
        "date": 1790755666774,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.9,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 12.86,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 18.36,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 23.25,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.04,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 22.61,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.89,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 137.95,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 51.02,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cc5fe345653b1782077833d7e5ba7837ad32fd5e",
          "message": "feat: Sync Core (#953)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-01T07:33:19Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/cc5fe345653b1782077833d7e5ba7837ad32fd5e"
        },
        "date": 1790842050904,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.09,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.18,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 19.97,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 23.09,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 24.74,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 22.13,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 43.7,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 137.23,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 47.32,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "18571e81c52c500fc6c3136b8a2ecb6f82834a33",
          "message": "feat: Sync Core (#962)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-02T07:30:15Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/18571e81c52c500fc6c3136b8a2ecb6f82834a33"
        },
        "date": 1790928331017,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.34,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 12.46,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 15.76,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.09,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.16,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.73,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 46.55,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 131.42,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "fd88fa5db112483013a01fb477893358df7fc6fb",
          "message": "Release v5.3.1",
          "timestamp": "2026-10-02T23:34:35Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/fd88fa5db112483013a01fb477893358df7fc6fb"
        },
        "date": 1791014877680,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.11,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.78,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.35,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.7,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.26,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.93,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.11,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 135.21,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 48.76,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f8956047972677a3aabb3fe14a2b09a034ac3f7d",
          "message": "feat: Sync Core (#966)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-04T09:16:00Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/f8956047972677a3aabb3fe14a2b09a034ac3f7d"
        },
        "date": 1791108033741,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.1,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 16.34,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 20.51,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.35,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.13,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.24,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.88,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 48.38,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 144.34,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "36efd7e4544eb8d440104214f9373730bb710d31",
          "message": "feat: Sync Core (#968)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-05T07:50:11Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/36efd7e4544eb8d440104214f9373730bb710d31"
        },
        "date": 1791188704748,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 16.86,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 22.22,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 23.51,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 27.93,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 29.89,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.39,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 48.2,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 46.2,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 147.53,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "68490da0c07da4cd2a0ebd2d21fec8bd465be407",
          "message": "feat: Sync Core (#985)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-06T07:32:10Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/68490da0c07da4cd2a0ebd2d21fec8bd465be407"
        },
        "date": 1791274304308,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.53,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 12.8,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 17.4,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.41,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.19,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 27.05,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 52.45,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 173.73,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 52.31,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c12f53a675ac389487d2dccf3709e9b826b8e984",
          "message": "feat: Sync Core (#1000)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-07T07:34:15Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/c12f53a675ac389487d2dccf3709e9b826b8e984"
        },
        "date": 1791360705593,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.75,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 15.98,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 21.3,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 32.08,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 38.39,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.97,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 58.3,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 48.2,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 135.57,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "31b1bd67d84d5b7a7b1504262502f951387a57f2",
          "message": "feat: Sync Core (#1010)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-08T07:35:44Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/31b1bd67d84d5b7a7b1504262502f951387a57f2"
        },
        "date": 1791447362704,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.7,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 21.54,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 22.79,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 76.87,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 90.45,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 26.09,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 50.48,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 131.07,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 54.27,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "158a619c5f625c1c2eb290637730cc3560a51c1c",
          "message": "feat: Sync Core (#1016)\n\nCo-authored-by: harperfastaibot[bot] <280766738+harperfastaibot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-09T04:37:54Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/158a619c5f625c1c2eb290637730cc3560a51c1c"
        },
        "date": 1791533579725,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.81,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 15.13,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 19.08,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.46,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 28,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.73,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 50.41,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 142.5,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 46.52,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e2c3f75d233178a647ddd56357f65046ca709cfd",
          "message": "feat: Sync Core (#1027)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-10T07:28:48Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e2c3f75d233178a647ddd56357f65046ca709cfd"
        },
        "date": 1791619488946,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 5.41,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 25,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 29.12,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 40.99,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 50.73,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 48.93,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 104.86,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 76.16,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 274.2,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ef4bcb904eff03e53a228bac6a9e0e05258d629a",
          "message": "feat: Sync Core (#1030)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-11T07:28:54Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ef4bcb904eff03e53a228bac6a9e0e05258d629a"
        },
        "date": 1791706005736,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.58,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 14.74,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 18.71,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.21,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 24.93,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.83,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 46.72,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 127.86,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 46.23,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "13e83fc6f4e2e1ad0ad61b7f7ef74ab79ce0cb41",
          "message": "feat: Sync Core (#1035)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-12T07:54:39Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/13e83fc6f4e2e1ad0ad61b7f7ef74ab79ce0cb41"
        },
        "date": 1791793704568,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.38,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 15.63,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 20.84,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.79,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.14,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.89,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 46.83,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 163.61,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 42.39,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f3355da63f166579c4112077e86b997b92a3aada",
          "message": "feat: Sync Core (#1039)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-13T07:39:14Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/f3355da63f166579c4112077e86b997b92a3aada"
        },
        "date": 1791879572985,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.49,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 14.44,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 18.29,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.04,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.79,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 27.12,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 70.76,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 233.87,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 39.56,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f0714155b8cd387029ab83d5824bc3d4bb892f1b",
          "message": "feat: Sync Core (#1041)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-14T07:29:39Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/f0714155b8cd387029ab83d5824bc3d4bb892f1b"
        },
        "date": 1791965146347,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.46,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 17.57,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 21.49,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.82,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.82,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.5,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.66,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 136,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 44.71,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "170b01f5b367ccd02a7d7f241c410245d9311b36",
          "message": "feat: Sync Core (#1043)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-15T07:30:43Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/170b01f5b367ccd02a7d7f241c410245d9311b36"
        },
        "date": 1792051470023,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.97,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.75,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.93,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.14,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.76,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.46,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 48.56,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 49.51,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 128.73,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e7439cc7c06b122608cc59084e9f32ac2df3cffc",
          "message": "Confirm relayed record lock recalls instead of answering them as errors (#1040)\n\n* Confirm relayed record lock recalls with the replication pool on\n\nThe replication session's OPERATION_REQUEST responder stamped requestId\ndirectly onto the operation's result. A record_lock_recall relayed from a\nnon-coordinating pool worker answers with a frozen constant, so the stamp\nthrew and the home received the confirmed recall as an error. A planned\nrecord_lock_apply_homes transition then could not prove quiescence and\nfell back to the ~6 minute drain, which is the recurring\nrecordLockApplyRetry shrink failure on the pool Cluster shard.\n\nmaterializeOperationResponse now returns a shallow copy of a plain-object\nresult (keeping a null prototype), so the responder only writes into an\nobject the transport owns. Other result shapes are unchanged.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Copy a plain operation result by property descriptor\n\nSpread and Object.assign read every enumerable field, including symbol\ngetters the encoder never touches, and drop a non-enumerable toJSON hook\nthat msgpackr honors on a null-prototype object. Copying the descriptors\nonto a new object with the same prototype reads nothing, so the encoder\nserializes the copy exactly as it would the original.\n\nNarrow the DESIGN.md note to plain-object results, and drop the bug\nhistory from the helper's docblock and the test comment.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Leave requestId to the caller and copy plain objects from any realm\n\nThe descriptor copy carried a result's own requestId descriptor, so a\nfrozen or non-enumerable requestId still blocked or hid the caller's\nstamp. The copy now omits it. A plain object built in another realm, such\nas an application loaded into its own VM context, has a different\nObject.prototype; recognizing any root prototype copies those too.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Copy only this realm's plain objects, with a fresh requestId slot\n\nA prototype whose own prototype is null is not necessarily a realm's\nObject.prototype: a class can be re-rooted on null, and copying its\ninstance drops the private-field brand its toJSON needs. Go back to this\nrealm's Object.prototype or a null prototype, and name objects from\nanother realm as returned unchanged.\n\nDeleting the copied requestId descriptor could expose an inherited\nread-only property or setter to the caller's stamp. Define a fresh\nwritable, enumerable own slot instead.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Spread ordinary results; copy only null-prototype ones by descriptor\n\nmsgpackr encodes an ordinary object from its own enumerable string keys\nand never consults toJSON there, so a spread is an exact copy and costs\nnothing measurable: 0.31 vs 0.34 us per answer including the encode,\nagainst 1.9-4.3 us for the descriptor copy. Only a null-prototype object\nhas its toJSON honored, so only that branch keeps the descriptor copy\nwith its fresh requestId slot.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Copy an operation result only when the stamp cannot extend it\n\nEvery copy shape tried so far encoded some valid answer differently: a\nspread drops a non-enumerable constructor/toJSON pair the encoder honors\nand reads symbol getters it skips; a descriptor copy rebinds getters to\nthe copy. Copy only a plain answer that cannot take a new property (the\nfrozen record_lock_recall constant), by descriptor with a fresh requestId\nslot. Every answer the responder can already stamp is returned as is and\nencodes exactly as before. Shared mutable answers such as NOT_HOME are\nstill stamped in place, which is harmless because the stamp and the\nencode are synchronous.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Drop a test comment the fixtures already state\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Copy only when the stamp would throw\n\nA sealed answer that already owns a writable requestId takes the stamp\non base, so leave it in place too: now no answer that encoded before is\ncopied. Pin the ordinary-object symbol-getter case, which is returned as\nis and never read.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n* Copy exactly when the requestId assignment would throw\n\nAn own requestId setter takes the stamp on base, so a sealed answer with\none is no longer copied. An own read-only requestId throws even on an\nextensible answer, so that answer is now copied too, which fixes a case\nthat failed on base.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HJEUNqDAjjChTCaUaeWs9F\nDispatch-Task: harper-pro-record-lock-apply-retry-ci-20261013\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T02:25:22Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e7439cc7c06b122608cc59084e9f32ac2df3cffc"
        },
        "date": 1792137747575,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.72,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 15.03,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 19.18,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.01,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.64,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.12,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.22,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 130.32,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 46.2,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "39c84b340a9be9f8a8cd8dcc087e4a7414a72800",
          "message": "feat: Sync Core (#1058)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-17T07:23:50Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/39c84b340a9be9f8a8cd8dcc087e4a7414a72800"
        },
        "date": 1792223966996,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.73,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 16.65,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 20.1,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.42,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.04,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.47,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 49.92,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 49.84,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 136.01,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bc74c7ec85ccbff8bf026f755fa855efbb7fd3b4",
          "message": "feat: Sync Core (#1062)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-18T07:24:12Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/bc74c7ec85ccbff8bf026f755fa855efbb7fd3b4"
        },
        "date": 1792310445398,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.73,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 19.76,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 21.06,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.02,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 31,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.08,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 58.69,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 44.08,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 170.02,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "850e980bee6078cfb17a5b594e6ba2c499cc658b",
          "message": "feat: Sync Core (#1075)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-19T07:42:26Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/850e980bee6078cfb17a5b594e6ba2c499cc658b"
        },
        "date": 1792397907510,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.02,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.14,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 15.75,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.17,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.78,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 26.19,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 53.98,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 42.61,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 161.78,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3dc5419336044ebfeb88febd21e10d693b0e2d1f",
          "message": "feat: Sync Core (#1107)\n\nCo-authored-by: harperfastaibot[bot] <280766738+harperfastaibot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-22T00:18:36Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/3dc5419336044ebfeb88febd21e10d693b0e2d1f"
        },
        "date": 1792656391774,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.67,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 15.27,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 19.75,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.02,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.54,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.78,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 51.1,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 144.48,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 54.75,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5452709282eb3275aa03d7c756ee2ee565218235",
          "message": "feat: Sync Core (#1111)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-23T07:31:34Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/5452709282eb3275aa03d7c756ee2ee565218235"
        },
        "date": 1792743079080,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.95,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 21.4,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 24.17,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 29.3,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 33.99,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 28.43,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 65.91,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 155.77,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 54.24,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4548b3d12e75a24736984de6e3119d7c9abecb6d",
          "message": "feat: Sync Core (#1117)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-10-24T07:22:33Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/4548b3d12e75a24736984de6e3119d7c9abecb6d"
        },
        "date": 1792828796205,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 11.36,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 21.23,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 24.49,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 29.41,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 33.52,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 28.15,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 56.15,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 164.91,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 54.25,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b7f0aed9557feba1467b661498d18baa1c8482a1",
          "message": "Make Node 26 the default runtime for Harper Pro 5.4 images (#1119)\n\n* Ship Node 26 as the default runtime for 5.4\n\nNode 26 enters Active LTS on 2026-10-28 and Node 24 has left it. The\nun-suffixed harper-pro image tags (which Fabric runs) follow the\nDockerfile default, so moving that default moves the release line.\n\n- Dockerfile and Dockerfile-gpu default to Node 26; .node-version too.\n  Dockerfile-openshift stays on 24: UBI10 has no nodejs-26-minimal yet.\n- The -pc legs build on the Dockerfile's default major instead of a\n  hard-coded 24, so the pointer-compression image follows the runtime.\n- The drift check covers 24 (v5.3) and 26 (main), and matches in-flight\n  base-image builds per major via the workflow's new run-name, so one\n  major's build no longer suppresses the other's rebuild.\n- Cherry-pick test dispatch pins the target release line's own Node\n  major, read from its Dockerfile, instead of a fixed 24.\n- PR, smoke, stress and YCSB defaults and the bench runner image move\n  to 26, so tests and trends run on the shipped runtime.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Build each pc base from the release line that ships it\n\nThe drift check now runs per release branch (main, v5.3), derives the\nNode major from that branch's Dockerfile and builds from its pins, so\nthe :24 base no longer takes main's uWS/pprof pins. A publish run\nwithout the per-major title blocks every major instead of none. The\ncherry-pick test dispatch fails loudly when a release Dockerfile has\nno Node default instead of falling through to the full matrix.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Fail the pc drift check when two release lines share a Node major\n\nResolve each release line's Node major in a first job and refuse to run\nwhen two lines default to the same one: their bases would publish over\nthe same :<major> tag and their builds would cancel each other.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Fail the pc image build when the Dockerfile's build and run majors differ\n\nThe pc leg pairs the build stage's NODE_BUILD_VERSION with a pc base\npicked from NODE_VERSION; native addons only load when both share a\nmajor, so check it instead of stating it in a comment.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Inherit the global NODE_VERSION in Dockerfile-gpu's run stage\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T03:12:44Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b7f0aed9557feba1467b661498d18baa1c8482a1"
        },
        "date": 1792915332372,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.62,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 22.78,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 24.43,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 28.58,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 33.36,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 26.98,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 68.97,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 151.63,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 58.88,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e6570e0d566858afba69b311357ac98638fa2a64",
          "message": "Fix sourcedFrom blob metadata divergence (#647)\n\n* test(cluster): cover competing sourced blob fills\n\nPin connections to every worker on two replicated nodes and race independent sourcedFrom fills through an external barrier. Require the raw record, point reads, metadata, and blob payload to converge on one write.\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* test(cluster): harden sourced blob race coverage\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* test(cluster): harden sourced race observers\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* test(cluster): explain post-probe convergence check\n\nClarify why the raw stores are scanned again after every worker has materialized the record.\n\nCo-Authored-By: GPT-5 Codex <noreply@openai.com>\n\n* test(cluster): bound operation retries and take the last version row\n\nPre-push review (codex graded + Gemini + Cursor Composer + Harper-domain\nadjudication) on this rebase found several reliability/correctness gaps in\nthe harper-pro#645 regression:\n\n- rawOperation and the cluster_status poll used bare fetch with no\n  AbortSignal, so a node that accepts the connection but never answers hangs\n  the retry loop until the suite's outer timeout. Bound both, and widen the\n  add_node retry classification to treat an abort/timeout as retryable\n  (it previously only matched ECONNREFUSED/ECONNRESET/connect errors and\n  would hard-fail on a timeout instead of retrying).\n- The final per-worker assertion loop had no retry, unlike every other probe\n  in this file, so a blob mid-write/pending-replication 500 could fail a\n  trial that was otherwise converged; wrap it in the same bounded retry.\n- Nothing asserted the two source fills came from different nodes, so the\n  regression could silently degrade to racing one node against itself;\n  assert distinct originTrial.calls[].node values.\n- PairPointProbe/PairScanProbe scanned from start: null and returned the\n  first version row for a key; take the last (highest-version) row instead\n  and start the scan at the key, removing an open question about whether a\n  superseded row could stand in for the live one.\n- Reworded the post-probe re-scan comment to state why it's needed (full\n  per-node records for the deepEqual/payloadToken checks, not just the\n  version+token match waitForAllWorkers already proved) instead of\n  narrating the line below it.\n\nVerified: build clean, npm run test:unit (1068 passing), lint:required\nclean, and the targeted regression 10/10 (env -u HDB_ROOT) after each round\nof fixes — including catching that the first AbortSignal.timeout(5000) on\nadd_node was too tight for this host's current load and needed widening to\n20000ms plus the retry-classification fix above.\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JipTU3AWDqkji2bbgQVgDJ\n\n* test(cluster): correct version-scan claim, surface fetch's wrapped cause\n\nDelta pre-push review round 2 (codex resume + Gemini) on the prior fix\ncommit found two real problems and disproved one of my own assumptions:\n\n- Verified against lmdb-js's own RangeOptions doc (\"Include version numbers\n  in each entry returned\") that versions:true decorates one row per key,\n  it does not expose multiple rows — so the prior commit's \"take the last\n  version row\" comment and logic were solving a problem that can't occur.\n  Simplified both probes back to a single bounded check-then-break at\n  start: target.id (keeps the earlier scan-bound efficiency fix, drops the\n  now-disproven multi-row handling and its inaccurate comment).\n- rawOperation's catch only forwarded error.message. Node's fetch wraps a\n  low-level connection failure (e.g. a peer not yet listening) in a generic\n  \"fetch failed\" TypeError and puts the real code on error.cause.code, so\n  the add_node retry-classification regex could never see it and would\n  hard-fail setup on a transient connection error instead of retrying.\n  Append error.cause.code to the forwarded message.\n- Reworded the post-probe re-scan comment: waitForAllWorkers's probes do\n  carry full records, its stability check just doesn't compare them: the\n  re-scan exists to get the node[0]/node[1] pairing the assertions need,\n  not because a full record was otherwise unavailable.\n\nDeferred (recorded for the PR body instead of fixed here — each is a\njudgment call already surfaced in round 1's decision ledger, not a defect):\nbootstrap-phase/wait-budget arithmetic that can exceed the suite's 300s\ntimeout on a genuine wedge, the barrier's fixed 10s window under load, and\nrunning all 10 trials on every cluster CI pass.\n\nVerified: build clean (also recovered node_modules from a pnpm-layout\nrewrite the review CLI made mid-run per the known\nharper-pro-local-engine-override issue: rm pnpm-lock.yaml\npnpm-workspace.yaml && npm ci), npm run test:unit (1068 passing),\nlint:required clean, targeted regression 10/10 (env -u HDB_ROOT).\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01JipTU3AWDqkji2bbgQVgDJ\n\n* test(cluster): cover the equal-version tie and both storage engines\n\nThe regression only exercised the easy half of the convergence claim: the\norigin never reported a `lastModified`, so each node minted its own monotonic\nversion and ordinary version ordering settled every race. The tie — both\nreplicas at the same candidate version, which cache-fill resolution has to\nbreak without node identity — was never reached, and only the default storage\nengine ran even though the resolution branches on `isRocksDB`.\n\nAdds a `tied-late` shape that parks the losing fill at the origin until its\npeer's record has replicated in, so the fill commits against a raced record at\nan equal version, and runs the suite over rocksdb and lmdb the way\nfullyConnectedReplication.test.mjs does. A barrier that never staged two\nconcurrent fills now restages on a suite-wide budget instead of failing a\ntrial that demonstrated nothing.\n\nMutating core's guard at resources/Table.ts:7214 — either to `true` or to\n`>=`, which reinstates the divergence — survives the previous test and fails\nthis one on both engines.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(cluster): bound bootstrap phases and harden worker discovery\n\nPre-push review found three ways this file can fail as a process rather than\nas a test, all of them worse now that it bootstraps twice — once per engine.\n\n`connectNodes` budgeted each retry attempt but not each phase, so a node that\naccepts the operations socket and never answers could spend ~22 minutes across\nthe three loops, and twice that across both suites: past the 25-minute cluster\njob cap, so the workflow dies before any phase reports its own diagnostic. Each\nphase now carries one deadline and hands its remaining budget to the request.\n\n`pendingFills` was constructed and only awaited after `releaseLateFill` had\nawaited real I/O, so a fill that rejected in between reached node as an\nunhandled rejection and took the whole runner down instead of failing one\ntrial.\n\nWorker discovery aborted the bootstrap on a single transient response from a\nworker still warming up, and dropped the agents it had already opened — they\nare unreachable from `ctx.agentsByNode`, which is never assigned when the\n`Promise.all` rejects, so `after` could not close them.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(cluster): bound worker discovery and never orphan a node\n\nMaking a failed worker probe non-fatal last round removed the only thing\nbounding discovery: 40 probes each waiting out a 20s request timeout is ~13\nminutes per node. Discovery now shares the bootstrap phase budget, which drops\nto 60s so all four phases together stay inside the suite's own 300s as well as\nthe cluster job cap.\n\n`startHarper` REPLACES `nodeCtx.harper` rather than filling it in, so a node\nwhose startup threw was never recorded and `after` could not tear it down —\nthe orphaned child then held its loopback ports against the next run. The\nhandle is now captured in a `finally`. Pinned agents are likewise assigned per\nnode instead of from the `Promise.all` result, so one node failing no longer\nstrands the sockets the other already opened, and the barrier origin rejects a\n`listen` error instead of letting it reach the runner unhandled.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(cluster): settle every setup task before failing the bootstrap\n\n`Promise.all` rejects on the first failure, so `after` could run while a\nsibling was still starting a node or pinning workers; that task then published\nits handle into the suite context after cleanup had already walked it, leaving\na Harper child holding its loopback ports for the rest of the run. Both setup\nfan-outs now settle fully and rethrow the first rejection afterwards, so every\nresource is registered before teardown looks for it.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(cluster): release the barrier on every giving-up path\n\nreleaseLateFill returned early when no second fill showed up inside the\nbarrier window, leaving the origin trial unreleased. A second fill that was\nonly slow then arrived to a state that armed a fresh 10s timer on top of the\ntime it had already spent, pushing its own request past the 20s socket timeout\n— so a merely-delayed race threw out of the trial instead of restaging. The\nrelease now happens in a finally covering both waits.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(cluster): survive a hole in the pinned-agent array during teardown\n\nA node whose worker pinning threw leaves its slot unassigned, so the cleanup\nloop read `undefined.values()` and threw out of `after` before reaching\nteardownHarper — leaking both Harper children and the origin server on exactly\nthe failure it was there to clean up after.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(cluster): yield on every miss while waiting for the late fill\n\nThe wait for the parked fill only yielded when fewer than two origin calls had\narrived. Once two had, an unrecognized hostname left `findIndex` at -1 and the\nloop spun synchronously for the whole barrier window — on the same event loop\nthe barrier origin answers from, so nothing could make progress out of it.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: GPT-5 Codex <noreply@openai.com>\nCo-authored-by: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-26T12:13:33Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/e6570e0d566858afba69b311357ac98638fa2a64"
        },
        "date": 1793024338069,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 12.9,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 25.13,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 26.58,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 34.57,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 41.7,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 32.58,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 65.34,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 140.65,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 60.8,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7631535b2d9b6024ffaf5bb83746e836c920e792",
          "message": "Repin core to main after harper#3571 (#1131)\n\nDispatch-Task: harper-pro-repin-core-after-3571\n\nCo-authored-by: Gemini <noreply@google.com>",
          "timestamp": "2026-10-27T03:49:22Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/7631535b2d9b6024ffaf5bb83746e836c920e792"
        },
        "date": 1793091347528,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.39,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 19.49,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 23.76,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 27.85,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 33.14,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 27.33,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 52.68,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 141.04,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 56.64,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ba49f3fdbcf818ea525f41b5858e6afaf0cf8325",
          "message": "Repair a blob left PENDING when a first copy is cut off before it saves a cursor (#1140)\n\n* Test that a cursorless copy re-delivery repairs a blob aborted mid-receive\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Repair an incomplete blob on any copy re-delivery, not only cursor resumes\n\nA first copy closed mid-blob before it banks a copy cursor reconnects as\nanother full copy. The in-place repair gate required a resume cursor or a\nsame-socket copy restart, so the re-sent bytes were orphaned and the\nrecord's blob stayed PENDING. Every blob-carrying copy frame now makes one\nstored-entry read shared by the identity-tie skip and repair selection,\nwith no miss cutoff.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Skip version and node mismatches before the copy tie check, recheck close after it\n\nAlso filter the stall fixture to blob descriptors and fix the DESIGN.md\nsentence the earlier edit broke.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Recheck connection ownership after the copy stored-state await\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Recheck ownership after the leading-duplicate repair await; trim comments\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Tear down the source when the peer's setup throws; trim a comment\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Return shared results for the common copy-frame outcomes\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n* Keep an in-place repair target when the source cannot supply its bytes\n\nA reverse copy from a peer that lacks a record's blob now reaches the\nstored stub as a repair target; unlinking it on the peer's permanent error\ndestroyed the origin's own file (blobGapEscalationBudget). Only a freshly\nminted file is unlinked.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-copy-blob-repair-cursorless\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-27T19:27:01Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ba49f3fdbcf818ea525f41b5858e6afaf0cf8325"
        },
        "date": 1793184847130,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 11.75,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 18.41,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 21.63,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 29.81,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 44.11,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 26.8,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 60.98,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 176.97,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 50.41,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b82cae2ec1efa9f0d09ca543a32c7324ef50c08d",
          "message": "ci(companion-check): retry transient GitHub 5xx so one blip does not turn main red (#1104)\n\n* ci(companion-check): retry transient GitHub 5xx in the sweep\n\nRun 39681971584 failed main on two 503s from the GitHub API; the same\nSHA was green on the 299 preceding scheduled runs. actions/github-script\ndefaults to retries: 0, so one blip fails the whole sweep.\n\nDispatch-Task: main-red-kriszyp_harper-pro_c9ab56b95_c787a03e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(companion-check): keep the sweep's guarded status write single-shot\n\nA retried write lands seconds after the sweep's freshness check and can\noverwrite a newer verdict from a pull_request_target run. Opt that one\nwrite out of retries; its failure path already posts pending.\n\nDispatch-Task: main-red-kriszyp_harper-pro_c9ab56b95_c787a03e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(companion-check): assert on request.retries, not the request key\n\nDispatch-Task: main-red-kriszyp_harper-pro_c9ab56b95_c787a03e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-30T13:13:13Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b82cae2ec1efa9f0d09ca543a32c7324ef50c08d"
        },
        "date": 1793374490353,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 27.01,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 56.3,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 62.81,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 222.21,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 271.41,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 109.97,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 233.03,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 298.22,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 176.55,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "3b7066bce69b54237f62e2b9e1daf90a36815550",
          "message": "Release v5.4.0-alpha.2",
          "timestamp": "2026-10-31T00:08:20Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/3b7066bce69b54237f62e2b9e1daf90a36815550"
        },
        "date": 1793453201039,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.29,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.83,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.86,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.46,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.03,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.7,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.33,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 54.63,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 115.89,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9d8df2397d0aff627ca0d6fb2eb1893f44543c86",
          "message": "Load AGENTS.md into Claude Code sessions by importing it from CLAUDE.md (#1208)\n\nCLAUDE.md held only a prose pointer, which Claude Code does not expand, so\na session saw AGENTS.md only if it chose to open it. `@AGENTS.md` is expanded\nat session start.\n\n\nDispatch-Task: harper-pro-claude-md-import-agents\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T03:46:36Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/9d8df2397d0aff627ca0d6fb2eb1893f44543c86"
        },
        "date": 1793621914625,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.38,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.94,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.26,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 23.69,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 24.15,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.18,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 45.46,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 120.74,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 53.3,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "abc868bef48896baade7b7bd1027fad2da5f1cf4",
          "message": "A defaulted replication pool no longer breaks app-resolved computed indexes or legacy residency hooks (#1202)\n\n* A defaulted replication pool no longer breaks app-resolved computed indexes or legacy residency hooks\n\nWith replication.threads omitted, core now starts no replication pool when the\napplications register Table.setResidency, Table.setResidencyById or an\napplication resolver for an indexed computed attribute (deprecated in 5.4), so\nthose databases keep replicating on HTTP workers with their hooks applied. The\npool's own startup warning for computed indexes is folded into core's\ndeprecation warning; an explicit replication.threads > 0 still refuses.\n\nFixes #1197\n\nDispatch-Task: hp-1197-pool-default-app-hazards\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBA88avYZ2sAqVBwkkC2\n\n* Pin core to harper#3833's merge commit\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-03T03:45:53Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/abc868bef48896baade7b7bd1027fad2da5f1cf4"
        },
        "date": 1793692579205,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.61,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 18.08,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 20.81,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.67,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.45,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.8,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 49.61,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 111.85,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 63.46,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7473cee99bf05330d30e3117a93da82b1f1d2344",
          "message": "A failed shared-structure save no longer makes replication peers drop records (#1260)\n\n* Replication sender reloads shared structures after a failed save\n\nA shared-structure save that throws resets the thread's encoder and marks it\nuninitialized without writing an audit record. Audit forwarding sends stored\nbytes, so nothing packs and reloads it: the sender then advertised a dictionary\nwith no typed structures, the peer replaced its decoder, and it skipped those\nrecords permanently as undecodable. Reload on the mark before comparing lengths.\n\nDispatch-Task: harper-pro-sender-structures-uninitialized\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Reload structures flag only after the reload succeeds, trim test comments\n\nDispatch-Task: harper-pro-sender-structures-uninitialized\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Drop the optional chain on the send-side structure length check\n\nDispatch-Task: harper-pro-sender-structures-uninitialized\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-04T03:41:42Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/7473cee99bf05330d30e3117a93da82b1f1d2344"
        },
        "date": 1793778911061,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 11.02,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.62,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.92,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.83,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.57,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.12,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.67,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 101.37,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 67.55,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "id": "33cce4d357b45890ba46183c97a757aca8bb7155",
          "message": "Release v5.4.0-beta.2",
          "timestamp": "2026-11-05T05:41:26Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/33cce4d357b45890ba46183c97a757aca8bb7155"
        },
        "date": 1793865030115,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.04,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.93,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.06,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.37,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.25,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.51,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 46.67,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 54.93,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 155,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ed54a4c9abf2d6c54d7a60b1f1215ac7f9c4b8d8",
          "message": "Stop cleanly with a live peer, and fix residencyConversion on main (#1282)\n\n* Stop residencyConversion's restarts cleanly, so its writer replica survives them\n\nSince harper#3943 a node with a live peer exits about 5.08 s after SIGTERM, and killHarper's\ndefault grace SIGKILLs it at 5 s. The next boot replays the transaction-log tail, replay stores\nthe non-owner writer replica as a stub, and the drain has nothing to demote (:355).\n\nStop with a grace above threads.shutdownTimeout and assert exit 0, so a forced stop fails with\nits cause. Remove the #1253 diagnostics, which were scoped to this issue.\n\nRefs #1252\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-1252-residency-conversion-fix\n\n* Bump core to close WebSockets promptly on process exit (HarperFast/harper#4058)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-1252-residency-conversion-fix\n\n* Test that a stop with a live peer is quick, clean, and keeps confirmed writes\n\nA joined node stops well under 5 s and exits 0 under killHarper's default grace. A confirm=1 write\nthat commits after SIGTERM still returns and reaches the peer, with replication sockets on a pool\nworker and on the request's own worker.\n\nRefs #1252\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-1252-residency-conversion-fix\n\n* Hold the test's confirmed write until after SIGTERM, deterministically\n\nThe write now commits only once the test allows it, after the signal, instead of after a fixed\ndelay. The exit wait starts before the signal and is bounded. Also correct the stale drop-table\ncomment that said SIGTERM exits at once.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-1252-residency-conversion-fix\n\n* Fail the test's write if it is never allowed to commit\n\nFalling through after a deadline could commit before SIGTERM on a stalled runner, and the test would\npass without exercising shutdown.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-1252-residency-conversion-fix\n\n* Bump core to the head of HarperFast/harper#4058\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: harper-pro-1252-residency-conversion-fix\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T04:39:24Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ed54a4c9abf2d6c54d7a60b1f1215ac7f9c4b8d8"
        },
        "date": 1793951851070,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.81,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 19.29,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 21.31,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.57,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.74,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.64,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 48.39,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 63.05,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 113.5,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d94ecf6919b9d6664d810a92f6c58d7913b308a9",
          "message": "Document how confirm/replicatedConfirmation counts peers (moved from documentation) (#1273)\n\n* docs: how confirm/replicatedConfirmation counts peers, from HarperFast/documentation\n\nPorts the v5 half of the open HarperFast/documentation#723 now that the sharding page lives\nhere, updated to current behavior: since harper-pro#1031 RocksDB counts a peer only for records\nit is resident for and refuses an unreachable count before the write, while LMDB keeps the\ndatabase-wide count and times out instead.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs: the RocksDB count is database-wide when no residency applies\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T03:59:05Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d94ecf6919b9d6664d810a92f6c58d7913b308a9"
        },
        "date": 1794038047800,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.18,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.28,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 17.16,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.38,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.93,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 26.13,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 51.6,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 55.14,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 151.23,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d94ecf6919b9d6664d810a92f6c58d7913b308a9",
          "message": "Document how confirm/replicatedConfirmation counts peers (moved from documentation) (#1273)\n\n* docs: how confirm/replicatedConfirmation counts peers, from HarperFast/documentation\n\nPorts the v5 half of the open HarperFast/documentation#723 now that the sharding page lives\nhere, updated to current behavior: since harper-pro#1031 RocksDB counts a peer only for records\nit is resident for and refuses an unreachable count before the write, while LMDB keeps the\ndatabase-wide count and times out instead.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs: the RocksDB count is database-wide when no residency applies\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T03:59:05Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d94ecf6919b9d6664d810a92f6c58d7913b308a9"
        },
        "date": 1794124470829,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.18,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.08,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 14.53,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.08,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.7,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.13,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.69,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 174.55,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 54.55,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ce3d46a983ea7174675b47f20ef438a8ac13e3d9",
          "message": "feat: Sync Core (#1274)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-08T15:49:59Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/ce3d46a983ea7174675b47f20ef438a8ac13e3d9"
        },
        "date": 1794210833274,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.58,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 12.19,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 14,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.24,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.78,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.24,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 50.15,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 182.8,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 49.08,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b64ae52aab39e612464f0fb5fd7b2e01fd5ff47e",
          "message": "Stop the Gemini Code Assist app reviewing every PR when it opens (#1302)\n\nThe GEMINI_ALWAYS_ON variable only gates the label-opt-in gemini-review.yml\nworkflow. Reviews from gemini-code-assist[bot] come from the GitHub App,\nwhich reviews on pull_request_opened by default when the repo has no\n.gemini/config.yaml. Turn off the automatic help, summary and review; a\n`/gemini review` comment still requests one.\n\n\nDispatch-Task: harper-pro-gemini-app-autoreview-off\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T04:11:00Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b64ae52aab39e612464f0fb5fd7b2e01fd5ff47e"
        },
        "date": 1794297003188,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.09,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.35,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.44,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.51,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.63,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.21,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 41.33,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 49.85,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 127.81,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "525d16beeb4975bc5da51b765bf722cc5d5c02db",
          "message": "feat: Sync Core (#1297)\n\nCo-authored-by: harperfastaibot[bot] <280766738+harperfastaibot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-11T05:32:33Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/525d16beeb4975bc5da51b765bf722cc5d5c02db"
        },
        "date": 1794383746940,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.57,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.52,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.54,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.24,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.76,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.03,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 49.14,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 63.43,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 111.63,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c2c68e74354fb4e97d544c94f15675779fa00686",
          "message": "feat: Sync Core (#1349)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-12T07:21:27Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/c2c68e74354fb4e97d544c94f15675779fa00686"
        },
        "date": 1794470162659,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.95,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 14.31,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 19.28,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.4,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.11,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.03,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 49.12,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 150.59,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 58.28,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6cf1be8730a820fbf94e20ce82eccdb794183e2d",
          "message": "feat: Sync Core (#1375)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-13T07:19:54Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/6cf1be8730a820fbf94e20ce82eccdb794183e2d"
        },
        "date": 1794556630583,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.64,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 20.07,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 21.36,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 28.59,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.7,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 27.89,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 54.82,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 100.59,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 63.22,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0afa54002f332475ecffb46902bfe03e21b115e1",
          "message": "feat: Sync Core (#1418)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-14T07:18:24Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/0afa54002f332475ecffb46902bfe03e21b115e1"
        },
        "date": 1794642737732,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.37,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.75,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.63,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.98,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.48,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.05,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 49.82,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 164.94,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 53.2,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "73a97dbca97123ab4b722aebe9c93ad059036c3c",
          "message": "feat: Sync Core (#1420)\n\nCo-authored-by: harperfastaibot[bot] <280766738+harperfastaibot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-15T02:21:19Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/73a97dbca97123ab4b722aebe9c93ad059036c3c"
        },
        "date": 1794729144822,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.37,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.28,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.12,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.61,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.11,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.95,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 105.24,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 57.32,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "49cf06fa956d91c67d328767d89113386cc1294c",
          "message": "feat: Sync Core (#1423)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-16T07:26:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/49cf06fa956d91c67d328767d89113386cc1294c"
        },
        "date": 1794816388701,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.91,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.4,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.73,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.47,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 24.96,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.05,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.93,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 125.69,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 54.93,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "945f5c0e5736e7d25e466fbe37fa3a6bbacc2ed3",
          "message": "feat: Sync Core (#1434)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-17T07:19:30Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/945f5c0e5736e7d25e466fbe37fa3a6bbacc2ed3"
        },
        "date": 1794902078826,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.14,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.6,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.56,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.87,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 27.41,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.21,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 49.92,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 138.64,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 59.24,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8aeba725027f4fe200db9d6bf577931a2d497295",
          "message": "feat: Sync Core (#1445)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-18T07:21:40Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/8aeba725027f4fe200db9d6bf577931a2d497295"
        },
        "date": 1794988578624,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.65,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 18.62,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 23.09,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.67,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 27.3,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.51,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 50.66,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 46.74,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 170.06,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "aa6067f4631504fc58974eced65135772320d2ae",
          "message": "feat: Sync Core (#1450)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-19T07:19:36Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/aa6067f4631504fc58974eced65135772320d2ae"
        },
        "date": 1795075100713,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 23.41,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 21.31,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 22.73,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.66,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.61,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.63,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 49.02,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 111.96,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 61.75,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c646ccf1242294d31317cea90ea6316e824bc144",
          "message": "feat: Sync Core (#1477)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-20T07:19:31Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/c646ccf1242294d31317cea90ea6316e824bc144"
        },
        "date": 1795161386798,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.47,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.83,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.91,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.5,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.06,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.23,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 48,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 56.42,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 135.08,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c423b3d458b46d97918bac8b0017f9d06a3e6d6e",
          "message": "feat: Sync Core (#1480)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-21T07:18:31Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/c423b3d458b46d97918bac8b0017f9d06a3e6d6e"
        },
        "date": 1795247665939,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.15,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.65,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.66,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.44,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.94,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.27,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 48.07,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 58.36,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 104.07,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c423b3d458b46d97918bac8b0017f9d06a3e6d6e",
          "message": "feat: Sync Core (#1480)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-21T07:18:31Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/c423b3d458b46d97918bac8b0017f9d06a3e6d6e"
        },
        "date": 1795334003912,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.62,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.03,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.45,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.3,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.91,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.39,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 59.7,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 105.15,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 57.23,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a3608c8840694777a8e1ce2976817e4cb0ae2e36",
          "message": "feat: Sync Core (#1484)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-23T07:21:44Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/a3608c8840694777a8e1ce2976817e4cb0ae2e36"
        },
        "date": 1795420456735,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.55,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 8.56,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.76,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.88,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.47,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.96,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 49.14,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 129.01,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 55.73,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7127b0db014758598bdcb71b0fd928ed5f34054f",
          "message": "feat: Sync Core (#1493)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-24T07:20:45Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/7127b0db014758598bdcb71b0fd928ed5f34054f"
        },
        "date": 1795506891035,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.41,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.36,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 14.41,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.99,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.49,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.19,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 48.09,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 154.5,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 52.85,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3a8110ea9625e848797154d7514a64c3b849e0e7",
          "message": "feat: Sync Core (#1498)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-25T07:20:03Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/3a8110ea9625e848797154d7514a64c3b849e0e7"
        },
        "date": 1795593372552,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.3,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.69,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 14.03,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.22,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.84,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.17,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.96,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 58.47,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 115.49,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "27172cbcdfcbe2bd2b8394671270933669889112",
          "message": "feat: Sync Core (#1500)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-26T07:20:30Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/27172cbcdfcbe2bd2b8394671270933669889112"
        },
        "date": 1795679784323,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.97,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.19,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 12.54,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 29.02,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.72,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.29,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 48.02,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 127.29,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 57.41,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a20817d4aa5bed57f1cbb1ef0917419f5d9564d3",
          "message": "feat: Sync Core (#1502)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-27T07:20:12Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/a20817d4aa5bed57f1cbb1ef0917419f5d9564d3"
        },
        "date": 1795766189362,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.35,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.44,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.67,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.96,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.5,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.41,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 48.44,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 107.51,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 60.15,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3880ccd1ce70cd582192b0171e5b2a02e3e41eaa",
          "message": "feat: Sync Core (#1504)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-28T07:17:28Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/3880ccd1ce70cd582192b0171e5b2a02e3e41eaa"
        },
        "date": 1795852325414,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.58,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.74,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.81,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.28,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 24.77,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.65,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.02,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 156.37,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 49.21,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3880ccd1ce70cd582192b0171e5b2a02e3e41eaa",
          "message": "feat: Sync Core (#1504)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-28T07:17:28Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/3880ccd1ce70cd582192b0171e5b2a02e3e41eaa"
        },
        "date": 1795938798625,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.87,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.68,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.24,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.86,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.34,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.05,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 49.67,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 52.15,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 142.09,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b766999c2a42ac21951a0363e683a9fcd265a8af",
          "message": "feat: Sync Core (#1508)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-11-30T07:22:49Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/b766999c2a42ac21951a0363e683a9fcd265a8af"
        },
        "date": 1796025653207,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.67,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 19.21,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.75,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.38,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.06,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 49.12,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 98.63,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 61.38,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d370e36f231f09beb9fd06f78ee2997745d523bf",
          "message": "feat: Sync Core (#1512)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-12-01T07:29:56Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d370e36f231f09beb9fd06f78ee2997745d523bf"
        },
        "date": 1796112342782,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.31,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 12.01,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.98,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.6,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 27.11,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.22,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 50.11,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 140.4,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 55.22,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d370e36f231f09beb9fd06f78ee2997745d523bf",
          "message": "feat: Sync Core (#1512)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-12-01T07:29:56Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d370e36f231f09beb9fd06f78ee2997745d523bf"
        },
        "date": 1796198621588,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.05,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.25,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.6,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.11,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.67,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.43,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 50.28,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 129.82,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 56.63,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d370e36f231f09beb9fd06f78ee2997745d523bf",
          "message": "feat: Sync Core (#1512)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-12-01T07:29:56Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d370e36f231f09beb9fd06f78ee2997745d523bf"
        },
        "date": 1796285153402,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.32,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.45,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.46,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.12,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.78,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.21,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.92,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 140.87,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 55.07,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harperfastaibot[bot]",
            "username": "harperfastaibot[bot]",
            "email": "280766738+harperfastaibot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d370e36f231f09beb9fd06f78ee2997745d523bf",
          "message": "feat: Sync Core (#1512)\n\nCo-authored-by: kriszyp <34054+kriszyp@users.noreply.github.com>",
          "timestamp": "2026-12-01T07:29:56Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/d370e36f231f09beb9fd06f78ee2997745d523bf"
        },
        "date": 1796371153177,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 12.38,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.5,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 18.14,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 27.67,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 28.4,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 26.32,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 52.06,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 135.01,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 58.4,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "424130a450524a7064a033e4a5edea8127dc4ffc",
          "message": "Keep a non-owner's retrieval socket open across a sharding-completeness change (#1523)\n\n* Keep a non-owner's retrieval socket open across a sharding-completeness change\n\nA node's sharding-completeness change (sharding-baseline-changed) closed\nevery identity-bound socket for the database with 1011, including an HTTP\nworker's cache-miss retrieval socket. Its in-flight GET_RECORD was rejected,\nor the next read found the socket down, and Replicator.load answered 502\n(nonOwnerRetrievalConnection.test.mjs:129 on main).\n\nThe stale state a completeness change leaves (this node's NODE_NAME\ncertificate and starts, the sender's subscribe-time origin restriction) only\nmatters to a replication stream; GET_RECORD checks completeness per request.\nreplicateOverWS now closes at once only a bound socket carrying a stream.\nAny other socket records the change and closes with the same 1011 before a\nstream starts on it: sending or receiving SUBSCRIPTION_REQUEST (rechecked\nafter the inbound setup awaits), or receiving COPY_START or an audit frame.\nA change that lands before the peer identifies is no longer dropped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Close a stale subscription setup before its recovery bound, and a socket once it streams\n\nRound-1 review fixes:\n- A completeness change during the inbound setup's send-authorization\n  await now abandons the setup before noteShardingResumeBound records a\n  bound, and the 503 exit there ends the hdb_nodes watch too.\n- A socket that started receiving a stream without this node's\n  SUBSCRIPTION_REQUEST (receivingStream) is closed at the change at once,\n  so a copy it is running stops instead of finishing on stale admission.\n- The integration test reads a second, cold key after the change, waits\n  for the held broadcast to be sent (a positive log control), waits for\n  the owner's shard map before picking keys, and always tears down.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Treat an emptied inbound subscription as carrying no stream\n\nAn empty SUBSCRIPTION_REQUEST ends the sender's stream, so a completeness\nchange records the refresh on that socket instead of closing it, and a\nlater SUBSCRIPTION_REQUEST takes it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* End the hdb_nodes watch on every partial-setup exit; worker-side test signal\n\nRound-2 review fixes:\n- Every exit of an inbound SUBSCRIPTION_REQUEST setup after the hdb_nodes\n  watch registers now ends it (endSubscriptionSetup), not only the stale\n  completeness exit.\n- An outbound connection with emptied subscriptions carries no stream, the\n  same as an emptied inbound one.\n- The audit-frame check reads the owed flag inline and writes\n  receivingStream only on the first frame.\n- The test hold stops polling when bootstrap drains and falls through to\n  the broadcast if it cannot write its marker; each thread logs when it\n  handled a held database's broadcast, and the integration test waits for\n  the HTTP worker's line before its second read.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Keep an emptied outbound leg for its terminal close; one flag read per audit frame\n\nRound-3 review fixes:\n- An outbound connection whose subscriptions were emptied waits for its\n  own terminal close, even if it streamed before, so a completeness change\n  only records the refresh on it.\n- The non-503 rethrow and the unsubscribe return of the inbound setup end\n  the hdb_nodes watch too.\n- The audit-frame path reads one flag per frame once a stream has started.\n- The test hold rechecks the bootstrap drain after its wait and stays off\n  for an empty directory variable.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Close a socket with any stream evidence at once; resume bound math inside its try\n\nRound-4 review fixes:\n- The watcher again closes at once a bound socket with a non-empty\n  subscription list or one that has received a stream frame, even if its\n  outbound list was later emptied: keeping such a leg open let in-flight\n  frames apply under the stale agreement, and the close matches what the\n  watcher did before this branch.\n- The resume-bound computation runs inside the try that ends the\n  hdb_nodes watch on failure.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-04T20:42:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/424130a450524a7064a033e4a5edea8127dc4ffc"
        },
        "date": 1796457253923,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.61,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.63,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.15,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.09,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.6,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.89,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 51.31,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 59.16,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 123.5,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "424130a450524a7064a033e4a5edea8127dc4ffc",
          "message": "Keep a non-owner's retrieval socket open across a sharding-completeness change (#1523)\n\n* Keep a non-owner's retrieval socket open across a sharding-completeness change\n\nA node's sharding-completeness change (sharding-baseline-changed) closed\nevery identity-bound socket for the database with 1011, including an HTTP\nworker's cache-miss retrieval socket. Its in-flight GET_RECORD was rejected,\nor the next read found the socket down, and Replicator.load answered 502\n(nonOwnerRetrievalConnection.test.mjs:129 on main).\n\nThe stale state a completeness change leaves (this node's NODE_NAME\ncertificate and starts, the sender's subscribe-time origin restriction) only\nmatters to a replication stream; GET_RECORD checks completeness per request.\nreplicateOverWS now closes at once only a bound socket carrying a stream.\nAny other socket records the change and closes with the same 1011 before a\nstream starts on it: sending or receiving SUBSCRIPTION_REQUEST (rechecked\nafter the inbound setup awaits), or receiving COPY_START or an audit frame.\nA change that lands before the peer identifies is no longer dropped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Close a stale subscription setup before its recovery bound, and a socket once it streams\n\nRound-1 review fixes:\n- A completeness change during the inbound setup's send-authorization\n  await now abandons the setup before noteShardingResumeBound records a\n  bound, and the 503 exit there ends the hdb_nodes watch too.\n- A socket that started receiving a stream without this node's\n  SUBSCRIPTION_REQUEST (receivingStream) is closed at the change at once,\n  so a copy it is running stops instead of finishing on stale admission.\n- The integration test reads a second, cold key after the change, waits\n  for the held broadcast to be sent (a positive log control), waits for\n  the owner's shard map before picking keys, and always tears down.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Treat an emptied inbound subscription as carrying no stream\n\nAn empty SUBSCRIPTION_REQUEST ends the sender's stream, so a completeness\nchange records the refresh on that socket instead of closing it, and a\nlater SUBSCRIPTION_REQUEST takes it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* End the hdb_nodes watch on every partial-setup exit; worker-side test signal\n\nRound-2 review fixes:\n- Every exit of an inbound SUBSCRIPTION_REQUEST setup after the hdb_nodes\n  watch registers now ends it (endSubscriptionSetup), not only the stale\n  completeness exit.\n- An outbound connection with emptied subscriptions carries no stream, the\n  same as an emptied inbound one.\n- The audit-frame check reads the owed flag inline and writes\n  receivingStream only on the first frame.\n- The test hold stops polling when bootstrap drains and falls through to\n  the broadcast if it cannot write its marker; each thread logs when it\n  handled a held database's broadcast, and the integration test waits for\n  the HTTP worker's line before its second read.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Keep an emptied outbound leg for its terminal close; one flag read per audit frame\n\nRound-3 review fixes:\n- An outbound connection whose subscriptions were emptied waits for its\n  own terminal close, even if it streamed before, so a completeness change\n  only records the refresh on it.\n- The non-503 rethrow and the unsubscribe return of the inbound setup end\n  the hdb_nodes watch too.\n- The audit-frame path reads one flag per frame once a stream has started.\n- The test hold rechecks the bootstrap drain after its wait and stays off\n  for an empty directory variable.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Close a socket with any stream evidence at once; resume bound math inside its try\n\nRound-4 review fixes:\n- The watcher again closes at once a bound socket with a non-empty\n  subscription list or one that has received a stream frame, even if its\n  outbound list was later emptied: keeping such a leg open let in-flight\n  frames apply under the stale agreement, and the close matches what the\n  watcher did before this branch.\n- The resume-bound computation runs inside the try that ends the\n  hdb_nodes watch on failure.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-04T20:42:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/424130a450524a7064a033e4a5edea8127dc4ffc"
        },
        "date": 1796543677916,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.88,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.77,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 12.99,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.19,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.8,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.82,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.22,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 57.23,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 146.64,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "424130a450524a7064a033e4a5edea8127dc4ffc",
          "message": "Keep a non-owner's retrieval socket open across a sharding-completeness change (#1523)\n\n* Keep a non-owner's retrieval socket open across a sharding-completeness change\n\nA node's sharding-completeness change (sharding-baseline-changed) closed\nevery identity-bound socket for the database with 1011, including an HTTP\nworker's cache-miss retrieval socket. Its in-flight GET_RECORD was rejected,\nor the next read found the socket down, and Replicator.load answered 502\n(nonOwnerRetrievalConnection.test.mjs:129 on main).\n\nThe stale state a completeness change leaves (this node's NODE_NAME\ncertificate and starts, the sender's subscribe-time origin restriction) only\nmatters to a replication stream; GET_RECORD checks completeness per request.\nreplicateOverWS now closes at once only a bound socket carrying a stream.\nAny other socket records the change and closes with the same 1011 before a\nstream starts on it: sending or receiving SUBSCRIPTION_REQUEST (rechecked\nafter the inbound setup awaits), or receiving COPY_START or an audit frame.\nA change that lands before the peer identifies is no longer dropped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Close a stale subscription setup before its recovery bound, and a socket once it streams\n\nRound-1 review fixes:\n- A completeness change during the inbound setup's send-authorization\n  await now abandons the setup before noteShardingResumeBound records a\n  bound, and the 503 exit there ends the hdb_nodes watch too.\n- A socket that started receiving a stream without this node's\n  SUBSCRIPTION_REQUEST (receivingStream) is closed at the change at once,\n  so a copy it is running stops instead of finishing on stale admission.\n- The integration test reads a second, cold key after the change, waits\n  for the held broadcast to be sent (a positive log control), waits for\n  the owner's shard map before picking keys, and always tears down.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Treat an emptied inbound subscription as carrying no stream\n\nAn empty SUBSCRIPTION_REQUEST ends the sender's stream, so a completeness\nchange records the refresh on that socket instead of closing it, and a\nlater SUBSCRIPTION_REQUEST takes it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* End the hdb_nodes watch on every partial-setup exit; worker-side test signal\n\nRound-2 review fixes:\n- Every exit of an inbound SUBSCRIPTION_REQUEST setup after the hdb_nodes\n  watch registers now ends it (endSubscriptionSetup), not only the stale\n  completeness exit.\n- An outbound connection with emptied subscriptions carries no stream, the\n  same as an emptied inbound one.\n- The audit-frame check reads the owed flag inline and writes\n  receivingStream only on the first frame.\n- The test hold stops polling when bootstrap drains and falls through to\n  the broadcast if it cannot write its marker; each thread logs when it\n  handled a held database's broadcast, and the integration test waits for\n  the HTTP worker's line before its second read.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Keep an emptied outbound leg for its terminal close; one flag read per audit frame\n\nRound-3 review fixes:\n- An outbound connection whose subscriptions were emptied waits for its\n  own terminal close, even if it streamed before, so a completeness change\n  only records the refresh on it.\n- The non-503 rethrow and the unsubscribe return of the inbound setup end\n  the hdb_nodes watch too.\n- The audit-frame path reads one flag per frame once a stream has started.\n- The test hold rechecks the bootstrap drain after its wait and stays off\n  for an empty directory variable.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n* Close a socket with any stream evidence at once; resume bound math inside its try\n\nRound-4 review fixes:\n- The watcher again closes at once a bound socket with a non-empty\n  subscription list or one that has received a stream frame, even if its\n  outbound list was later emptied: keeping such a leg open let in-flight\n  frames apply under the stale agreement, and the close matches what the\n  watcher did before this branch.\n- The resume-bound computation runs inside the try that ends the\n  hdb_nodes watch on failure.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_017xoBAAEXRQU8ZhkX8JMrby\nDispatch-Task: proposal-kriszyp-ci-harper-pro-non-owner-retrieval-1011-502-513a68\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-04T20:42:55Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/424130a450524a7064a033e4a5edea8127dc4ffc"
        },
        "date": 1796630265711,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.15,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.75,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.95,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 27.65,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.95,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.73,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 51.17,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 135.45,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 55.14,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "4115a9fe652f6ddceffd7c9484e0f1e1b666ca62",
          "message": "chore(deps): update pin digests",
          "timestamp": "2026-12-07T09:43:08Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/4115a9fe652f6ddceffd7c9484e0f1e1b666ca62"
        },
        "date": 1796718056191,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.39,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.99,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.47,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.67,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.24,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.29,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 48.18,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 161.95,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 56.07,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "38824dbad84661ca41f3f0b03c7e11fff7431491",
          "message": "Let the sharding bootstrap echo check tolerate a retired origin's bounded hdb_nodes re-logs on node 3 (#1527) (#1528)\n\n* Keep the sharding bootstrap echo check at three copies, except node 3's bounded re-logs of the retired origin's hdb_nodes entries\n\nshardingBootstrap.test.mjs's assertNoEcho has failed on one cluster leg in about\n1 of 3 main runs since 2026-11-20, and on two legs at 4115a9fe6. Every failure\nhas the same fingerprint: at the post-restore check, node 3 (offline while test\n4 removed the original node 2) holds 4 to 12 copies of one of that retired\norigin's hdb_nodes entries. That is a bounded product defect, filed as #1527,\nnot the re-log loop (#1306, thousands of copies) the check exists to catch.\n\nBootstrapEcho now reports every entry logged more than three times (capped,\nwith the total) instead of a single maximum, and a pure helper,\nauditEchoViolations, applies the limits. Every entry keeps the limit of three,\nexcept that at the post-restore check node 3's hdb_nodes entries from a\nretired origin may reach 50: 4x the worst seen, far below the smallest loop\nseen (1,417). A report cut at the cap, or a malformed one, fails. assertNoEcho\nlogs any repeated entries it sees, so CI records the counts.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Report the most-copied entry per table and log, so no diagnostic cap can fail the echo check\n\nBootstrapEcho returned every entry over three copies, capped at 200, and a\nreport cut at the cap failed even when every entry was within its budget.\nThe budgets are per table and log, so the fixture now reports the most-copied\nentry for each table and log that has one over three copies, with how many\nentries there are over three. The response stays a few rows and needs no cap.\n\nauditEchoViolations now rejects a report that is not that list, an entry\nwithout a table, or a count of three or less, and assertNoEcho names the node\nand checkpoint when it does. It logs the report only after validating it.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Name up to five over-limit entries per log in the echo report, and word it as a check, not a time\n\nThe report kept only the most-copied entry per table and log, so the other\nentries over three copies lost their identity; narrowing the #1527 tolerance\nto a record or operation needs them. Each group now lists up to five of them.\nThe audit scan counts the whole log, so the log line and the error context say\n\"at the <write> check\" rather than \"after <write>\".\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T04:00:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/38824dbad84661ca41f3f0b03c7e11fff7431491"
        },
        "date": 1796803089659,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.68,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 12.18,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.84,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.27,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.79,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.92,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 48.72,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 58.93,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 139.17,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "38824dbad84661ca41f3f0b03c7e11fff7431491",
          "message": "Let the sharding bootstrap echo check tolerate a retired origin's bounded hdb_nodes re-logs on node 3 (#1527) (#1528)\n\n* Keep the sharding bootstrap echo check at three copies, except node 3's bounded re-logs of the retired origin's hdb_nodes entries\n\nshardingBootstrap.test.mjs's assertNoEcho has failed on one cluster leg in about\n1 of 3 main runs since 2026-11-20, and on two legs at 4115a9fe6. Every failure\nhas the same fingerprint: at the post-restore check, node 3 (offline while test\n4 removed the original node 2) holds 4 to 12 copies of one of that retired\norigin's hdb_nodes entries. That is a bounded product defect, filed as #1527,\nnot the re-log loop (#1306, thousands of copies) the check exists to catch.\n\nBootstrapEcho now reports every entry logged more than three times (capped,\nwith the total) instead of a single maximum, and a pure helper,\nauditEchoViolations, applies the limits. Every entry keeps the limit of three,\nexcept that at the post-restore check node 3's hdb_nodes entries from a\nretired origin may reach 50: 4x the worst seen, far below the smallest loop\nseen (1,417). A report cut at the cap, or a malformed one, fails. assertNoEcho\nlogs any repeated entries it sees, so CI records the counts.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Report the most-copied entry per table and log, so no diagnostic cap can fail the echo check\n\nBootstrapEcho returned every entry over three copies, capped at 200, and a\nreport cut at the cap failed even when every entry was within its budget.\nThe budgets are per table and log, so the fixture now reports the most-copied\nentry for each table and log that has one over three copies, with how many\nentries there are over three. The response stays a few rows and needs no cap.\n\nauditEchoViolations now rejects a report that is not that list, an entry\nwithout a table, or a count of three or less, and assertNoEcho names the node\nand checkpoint when it does. It logs the report only after validating it.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Name up to five over-limit entries per log in the echo report, and word it as a check, not a time\n\nThe report kept only the most-copied entry per table and log, so the other\nentries over three copies lost their identity; narrowing the #1527 tolerance\nto a record or operation needs them. Each group now lists up to five of them.\nThe audit scan counts the whole log, so the log line and the error context say\n\"at the <write> check\" rather than \"after <write>\".\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T04:00:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/38824dbad84661ca41f3f0b03c7e11fff7431491"
        },
        "date": 1796889493306,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.94,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.18,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.64,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.64,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 27.18,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.49,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 50.37,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 55.47,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 139.35,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "38824dbad84661ca41f3f0b03c7e11fff7431491",
          "message": "Let the sharding bootstrap echo check tolerate a retired origin's bounded hdb_nodes re-logs on node 3 (#1527) (#1528)\n\n* Keep the sharding bootstrap echo check at three copies, except node 3's bounded re-logs of the retired origin's hdb_nodes entries\n\nshardingBootstrap.test.mjs's assertNoEcho has failed on one cluster leg in about\n1 of 3 main runs since 2026-11-20, and on two legs at 4115a9fe6. Every failure\nhas the same fingerprint: at the post-restore check, node 3 (offline while test\n4 removed the original node 2) holds 4 to 12 copies of one of that retired\norigin's hdb_nodes entries. That is a bounded product defect, filed as #1527,\nnot the re-log loop (#1306, thousands of copies) the check exists to catch.\n\nBootstrapEcho now reports every entry logged more than three times (capped,\nwith the total) instead of a single maximum, and a pure helper,\nauditEchoViolations, applies the limits. Every entry keeps the limit of three,\nexcept that at the post-restore check node 3's hdb_nodes entries from a\nretired origin may reach 50: 4x the worst seen, far below the smallest loop\nseen (1,417). A report cut at the cap, or a malformed one, fails. assertNoEcho\nlogs any repeated entries it sees, so CI records the counts.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Report the most-copied entry per table and log, so no diagnostic cap can fail the echo check\n\nBootstrapEcho returned every entry over three copies, capped at 200, and a\nreport cut at the cap failed even when every entry was within its budget.\nThe budgets are per table and log, so the fixture now reports the most-copied\nentry for each table and log that has one over three copies, with how many\nentries there are over three. The response stays a few rows and needs no cap.\n\nauditEchoViolations now rejects a report that is not that list, an entry\nwithout a table, or a count of three or less, and assertNoEcho names the node\nand checkpoint when it does. It logs the report only after validating it.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Name up to five over-limit entries per log in the echo report, and word it as a check, not a time\n\nThe report kept only the most-copied entry per table and log, so the other\nentries over three copies lost their identity; narrowing the #1527 tolerance\nto a record or operation needs them. Each group now lists up to five of them.\nThe audit scan counts the whole log, so the log line and the error context say\n\"at the <write> check\" rather than \"after <write>\".\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T04:00:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/38824dbad84661ca41f3f0b03c7e11fff7431491"
        },
        "date": 1796975980708,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.32,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.96,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 12.94,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.47,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 27.07,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.53,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 50.47,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 122.56,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 57.24,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "38824dbad84661ca41f3f0b03c7e11fff7431491",
          "message": "Let the sharding bootstrap echo check tolerate a retired origin's bounded hdb_nodes re-logs on node 3 (#1527) (#1528)\n\n* Keep the sharding bootstrap echo check at three copies, except node 3's bounded re-logs of the retired origin's hdb_nodes entries\n\nshardingBootstrap.test.mjs's assertNoEcho has failed on one cluster leg in about\n1 of 3 main runs since 2026-11-20, and on two legs at 4115a9fe6. Every failure\nhas the same fingerprint: at the post-restore check, node 3 (offline while test\n4 removed the original node 2) holds 4 to 12 copies of one of that retired\norigin's hdb_nodes entries. That is a bounded product defect, filed as #1527,\nnot the re-log loop (#1306, thousands of copies) the check exists to catch.\n\nBootstrapEcho now reports every entry logged more than three times (capped,\nwith the total) instead of a single maximum, and a pure helper,\nauditEchoViolations, applies the limits. Every entry keeps the limit of three,\nexcept that at the post-restore check node 3's hdb_nodes entries from a\nretired origin may reach 50: 4x the worst seen, far below the smallest loop\nseen (1,417). A report cut at the cap, or a malformed one, fails. assertNoEcho\nlogs any repeated entries it sees, so CI records the counts.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Report the most-copied entry per table and log, so no diagnostic cap can fail the echo check\n\nBootstrapEcho returned every entry over three copies, capped at 200, and a\nreport cut at the cap failed even when every entry was within its budget.\nThe budgets are per table and log, so the fixture now reports the most-copied\nentry for each table and log that has one over three copies, with how many\nentries there are over three. The response stays a few rows and needs no cap.\n\nauditEchoViolations now rejects a report that is not that list, an entry\nwithout a table, or a count of three or less, and assertNoEcho names the node\nand checkpoint when it does. It logs the report only after validating it.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Name up to five over-limit entries per log in the echo report, and word it as a check, not a time\n\nThe report kept only the most-copied entry per table and log, so the other\nentries over three copies lost their identity; narrowing the #1527 tolerance\nto a record or operation needs them. Each group now lists up to five of them.\nThe audit scan counts the whole log, so the log line and the error context say\n\"at the <write> check\" rather than \"after <write>\".\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T04:00:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/38824dbad84661ca41f3f0b03c7e11fff7431491"
        },
        "date": 1797062404351,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.36,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 12.32,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 18.37,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.18,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.72,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.05,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 49.7,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 63.02,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 109.31,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "38824dbad84661ca41f3f0b03c7e11fff7431491",
          "message": "Let the sharding bootstrap echo check tolerate a retired origin's bounded hdb_nodes re-logs on node 3 (#1527) (#1528)\n\n* Keep the sharding bootstrap echo check at three copies, except node 3's bounded re-logs of the retired origin's hdb_nodes entries\n\nshardingBootstrap.test.mjs's assertNoEcho has failed on one cluster leg in about\n1 of 3 main runs since 2026-11-20, and on two legs at 4115a9fe6. Every failure\nhas the same fingerprint: at the post-restore check, node 3 (offline while test\n4 removed the original node 2) holds 4 to 12 copies of one of that retired\norigin's hdb_nodes entries. That is a bounded product defect, filed as #1527,\nnot the re-log loop (#1306, thousands of copies) the check exists to catch.\n\nBootstrapEcho now reports every entry logged more than three times (capped,\nwith the total) instead of a single maximum, and a pure helper,\nauditEchoViolations, applies the limits. Every entry keeps the limit of three,\nexcept that at the post-restore check node 3's hdb_nodes entries from a\nretired origin may reach 50: 4x the worst seen, far below the smallest loop\nseen (1,417). A report cut at the cap, or a malformed one, fails. assertNoEcho\nlogs any repeated entries it sees, so CI records the counts.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Report the most-copied entry per table and log, so no diagnostic cap can fail the echo check\n\nBootstrapEcho returned every entry over three copies, capped at 200, and a\nreport cut at the cap failed even when every entry was within its budget.\nThe budgets are per table and log, so the fixture now reports the most-copied\nentry for each table and log that has one over three copies, with how many\nentries there are over three. The response stays a few rows and needs no cap.\n\nauditEchoViolations now rejects a report that is not that list, an entry\nwithout a table, or a count of three or less, and assertNoEcho names the node\nand checkpoint when it does. It logs the report only after validating it.\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n* Name up to five over-limit entries per log in the echo report, and word it as a check, not a time\n\nThe report kept only the most-copied entry per table and log, so the other\nentries over three copies lost their identity; narrowing the #1527 tolerance\nto a record or operation needs them. Each group now lists up to five of them.\nThe audit scan counts the whole log, so the log line and the error context say\n\"at the <write> check\" rather than \"after <write>\".\n\nRefs #1527\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nDispatch-Task: main-red-kriszyp_harper-pro_4115a9fe6_f0efc59e\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T04:00:52Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/38824dbad84661ca41f3f0b03c7e11fff7431491"
        },
        "date": 1797148645901,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.54,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.57,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.3,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.78,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.13,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.39,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 50.47,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 54.03,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 151.37,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "11d0a55a7a7d4a9a6366bb00d378c1cf96ca0a0a",
          "message": "chore(deps): update actions/setup-node action to v7.2.0 (#1544)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-14T07:22:12Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/11d0a55a7a7d4a9a6366bb00d378c1cf96ca0a0a"
        },
        "date": 1797235800750,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 9.66,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.63,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.58,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.21,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.77,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.89,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 51.21,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 60.18,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 136.32,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "1649369edc214b3278c054c943b4cb2e413ba2e9",
          "message": "chore(deps): update actions/setup-node action to v7.2.0",
          "timestamp": "2026-12-14T07:16:11Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/1649369edc214b3278c054c943b4cb2e413ba2e9"
        },
        "date": 1797321706255,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 11.2,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 13.37,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 18.23,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.02,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.67,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.9,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 54.63,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 145.89,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 55.19,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "1649369edc214b3278c054c943b4cb2e413ba2e9",
          "message": "chore(deps): update actions/setup-node action to v7.2.0",
          "timestamp": "2026-12-14T07:16:11Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/1649369edc214b3278c054c943b4cb2e413ba2e9"
        },
        "date": 1797407616795,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.93,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.02,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.62,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.55,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.09,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.78,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 47.25,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 56.12,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 143.32,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "1649369edc214b3278c054c943b4cb2e413ba2e9",
          "message": "chore(deps): update actions/setup-node action to v7.2.0",
          "timestamp": "2026-12-14T07:16:11Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/1649369edc214b3278c054c943b4cb2e413ba2e9"
        },
        "date": 1797495779413,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.01,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.01,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.98,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.34,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 24.85,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.65,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 48.28,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 156.36,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 56.41,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dfd664cb2b191dfa1071d9dff85e7663abe1a2e3",
          "message": "Fix the powerLossOwnOriginRecovery same-boot restart flake by checking data's recovery decisions, not any held report (#1545)\n\n* Check the same-boot restart's own-origin asks for data at the decision, not by any held report\n\npowerLossOwnOriginRecovery's same-boot restart subtest failed on main (run\n49321784047, one leg) with \"A asked a peer for its own writes after a process\nrestart\". Recovery epochs are per database, system included, and the test only\nawaits data's recovery before the crash. When B's system socket is still in\nreconnect backoff, B never reports for system, so the continued system epoch\nrightly asks B again after the restart (DESIGN 39), and the shared `held`\nmarker fired.\n\nThe marker was also the wrong observation point: it is written only after a\npeer's whole pass settles, and the subtest never bounds C's pass, so its\nabsence could not prove that A did not ask. A test-only hook now records each\npeer's ask/no-ask at the recoveryRangeFor call. The subtest waits, bounded, for\nboth peers' data decisions and requires \"no\". The sync-failure subtest requires\n\"yes\" from both as a positive control. The hook is gated by the existing\nHARPER_TEST_HOLD_OWN_ORIGIN_REPORT_DIR, so production behavior does not change.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Publish own-origin recovery decisions as empty files named by the decision\n\nThe decision stamp was written as a payload after the file was created or\ntruncated, so the test's poll could read an empty value. Each decision is now\nan empty `asked-<database>/<peer>.yes|.no` file created with `wx`, so a reader\nneeds only readdir and a `yes` from any thread wins. The per-database directory\nalso removes the database/peer name aliasing. The same-boot subtest releases\nany report it parked, and the hold log line names its database.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Wait for data's own parked report, and encode the test markers' names\n\n`held` is written for every database, so the lock subtests could start their\n\"rows back, report not yet durable\" checks on a parked system report while\ndata's rows were still in flight. The hold also writes held-<database>, and\nboth subtests wait on held-data. Decision markers move under\nasked/<database>/ with both name segments percent-encoded, and every\ncrashAndRestartA registers its release as soon as it creates the hold\ndirectory, so a parked report settles even when the restart's mesh wait fails.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Park an own-origin report even when its hold marker cannot be written\n\nA failed marker write used to reject the hold, so the report went straight to\nretry while a held-<database> written just before it already satisfied the\ntest's wait. The marker writes now only log on failure, and the report still\nparks until release. The test encodes held-<DB> the way the writer does.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T12:57:14Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/dfd664cb2b191dfa1071d9dff85e7663abe1a2e3"
        },
        "date": 1797580670469,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.55,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 12.76,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 16.91,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 27.11,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 27.86,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 26.41,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 52.1,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 154.11,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 50.42,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dfd664cb2b191dfa1071d9dff85e7663abe1a2e3",
          "message": "Fix the powerLossOwnOriginRecovery same-boot restart flake by checking data's recovery decisions, not any held report (#1545)\n\n* Check the same-boot restart's own-origin asks for data at the decision, not by any held report\n\npowerLossOwnOriginRecovery's same-boot restart subtest failed on main (run\n49321784047, one leg) with \"A asked a peer for its own writes after a process\nrestart\". Recovery epochs are per database, system included, and the test only\nawaits data's recovery before the crash. When B's system socket is still in\nreconnect backoff, B never reports for system, so the continued system epoch\nrightly asks B again after the restart (DESIGN 39), and the shared `held`\nmarker fired.\n\nThe marker was also the wrong observation point: it is written only after a\npeer's whole pass settles, and the subtest never bounds C's pass, so its\nabsence could not prove that A did not ask. A test-only hook now records each\npeer's ask/no-ask at the recoveryRangeFor call. The subtest waits, bounded, for\nboth peers' data decisions and requires \"no\". The sync-failure subtest requires\n\"yes\" from both as a positive control. The hook is gated by the existing\nHARPER_TEST_HOLD_OWN_ORIGIN_REPORT_DIR, so production behavior does not change.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Publish own-origin recovery decisions as empty files named by the decision\n\nThe decision stamp was written as a payload after the file was created or\ntruncated, so the test's poll could read an empty value. Each decision is now\nan empty `asked-<database>/<peer>.yes|.no` file created with `wx`, so a reader\nneeds only readdir and a `yes` from any thread wins. The per-database directory\nalso removes the database/peer name aliasing. The same-boot subtest releases\nany report it parked, and the hold log line names its database.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Wait for data's own parked report, and encode the test markers' names\n\n`held` is written for every database, so the lock subtests could start their\n\"rows back, report not yet durable\" checks on a parked system report while\ndata's rows were still in flight. The hold also writes held-<database>, and\nboth subtests wait on held-data. Decision markers move under\nasked/<database>/ with both name segments percent-encoded, and every\ncrashAndRestartA registers its release as soon as it creates the hold\ndirectory, so a parked report settles even when the restart's mesh wait fails.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Park an own-origin report even when its hold marker cannot be written\n\nA failed marker write used to reject the hold, so the report went straight to\nretry while a held-<database> written just before it already satisfied the\ntest's wait. The marker writes now only log on failure, and the report still\nparks until release. The test encodes held-<DB> the way the writer does.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T12:57:14Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/dfd664cb2b191dfa1071d9dff85e7663abe1a2e3"
        },
        "date": 1797666815654,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.39,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.67,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 12.23,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.24,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.8,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.49,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 50.63,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 50.56,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 176.65,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dfd664cb2b191dfa1071d9dff85e7663abe1a2e3",
          "message": "Fix the powerLossOwnOriginRecovery same-boot restart flake by checking data's recovery decisions, not any held report (#1545)\n\n* Check the same-boot restart's own-origin asks for data at the decision, not by any held report\n\npowerLossOwnOriginRecovery's same-boot restart subtest failed on main (run\n49321784047, one leg) with \"A asked a peer for its own writes after a process\nrestart\". Recovery epochs are per database, system included, and the test only\nawaits data's recovery before the crash. When B's system socket is still in\nreconnect backoff, B never reports for system, so the continued system epoch\nrightly asks B again after the restart (DESIGN 39), and the shared `held`\nmarker fired.\n\nThe marker was also the wrong observation point: it is written only after a\npeer's whole pass settles, and the subtest never bounds C's pass, so its\nabsence could not prove that A did not ask. A test-only hook now records each\npeer's ask/no-ask at the recoveryRangeFor call. The subtest waits, bounded, for\nboth peers' data decisions and requires \"no\". The sync-failure subtest requires\n\"yes\" from both as a positive control. The hook is gated by the existing\nHARPER_TEST_HOLD_OWN_ORIGIN_REPORT_DIR, so production behavior does not change.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Publish own-origin recovery decisions as empty files named by the decision\n\nThe decision stamp was written as a payload after the file was created or\ntruncated, so the test's poll could read an empty value. Each decision is now\nan empty `asked-<database>/<peer>.yes|.no` file created with `wx`, so a reader\nneeds only readdir and a `yes` from any thread wins. The per-database directory\nalso removes the database/peer name aliasing. The same-boot subtest releases\nany report it parked, and the hold log line names its database.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Wait for data's own parked report, and encode the test markers' names\n\n`held` is written for every database, so the lock subtests could start their\n\"rows back, report not yet durable\" checks on a parked system report while\ndata's rows were still in flight. The hold also writes held-<database>, and\nboth subtests wait on held-data. Decision markers move under\nasked/<database>/ with both name segments percent-encoded, and every\ncrashAndRestartA registers its release as soon as it creates the hold\ndirectory, so a parked report settles even when the restart's mesh wait fails.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Park an own-origin report even when its hold marker cannot be written\n\nA failed marker write used to reject the hold, so the report went straight to\nretry while a held-<database> written just before it already satisfied the\ntest's wait. The marker writes now only log on failure, and the report still\nparks until release. The test encodes held-<DB> the way the writer does.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T12:57:14Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/dfd664cb2b191dfa1071d9dff85e7663abe1a2e3"
        },
        "date": 1797753117012,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.66,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.86,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.81,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.26,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 24.81,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.44,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 46.65,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 175.78,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 48.95,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dfd664cb2b191dfa1071d9dff85e7663abe1a2e3",
          "message": "Fix the powerLossOwnOriginRecovery same-boot restart flake by checking data's recovery decisions, not any held report (#1545)\n\n* Check the same-boot restart's own-origin asks for data at the decision, not by any held report\n\npowerLossOwnOriginRecovery's same-boot restart subtest failed on main (run\n49321784047, one leg) with \"A asked a peer for its own writes after a process\nrestart\". Recovery epochs are per database, system included, and the test only\nawaits data's recovery before the crash. When B's system socket is still in\nreconnect backoff, B never reports for system, so the continued system epoch\nrightly asks B again after the restart (DESIGN 39), and the shared `held`\nmarker fired.\n\nThe marker was also the wrong observation point: it is written only after a\npeer's whole pass settles, and the subtest never bounds C's pass, so its\nabsence could not prove that A did not ask. A test-only hook now records each\npeer's ask/no-ask at the recoveryRangeFor call. The subtest waits, bounded, for\nboth peers' data decisions and requires \"no\". The sync-failure subtest requires\n\"yes\" from both as a positive control. The hook is gated by the existing\nHARPER_TEST_HOLD_OWN_ORIGIN_REPORT_DIR, so production behavior does not change.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Publish own-origin recovery decisions as empty files named by the decision\n\nThe decision stamp was written as a payload after the file was created or\ntruncated, so the test's poll could read an empty value. Each decision is now\nan empty `asked-<database>/<peer>.yes|.no` file created with `wx`, so a reader\nneeds only readdir and a `yes` from any thread wins. The per-database directory\nalso removes the database/peer name aliasing. The same-boot subtest releases\nany report it parked, and the hold log line names its database.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Wait for data's own parked report, and encode the test markers' names\n\n`held` is written for every database, so the lock subtests could start their\n\"rows back, report not yet durable\" checks on a parked system report while\ndata's rows were still in flight. The hold also writes held-<database>, and\nboth subtests wait on held-data. Decision markers move under\nasked/<database>/ with both name segments percent-encoded, and every\ncrashAndRestartA registers its release as soon as it creates the hold\ndirectory, so a parked report settles even when the restart's mesh wait fails.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Park an own-origin report even when its hold marker cannot be written\n\nA failed marker write used to reject the hold, so the report went straight to\nretry while a held-<database> written just before it already satisfied the\ntest's wait. The marker writes now only log on failure, and the report still\nparks until release. The test encodes held-<DB> the way the writer does.\n\nDispatch-Task: main-red-kriszyp_harper-pro_1649369ed_f0efc59e\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T12:57:14Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/dfd664cb2b191dfa1071d9dff85e7663abe1a2e3"
        },
        "date": 1797839739409,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.43,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.67,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.64,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.88,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.4,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.25,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 50.02,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 123.71,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 55.81,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "eb3b72c1a124a964ea25f078ddcb415276176c87",
          "message": "chore(deps): update softprops/action-gh-release action to v3.0.6",
          "timestamp": "2026-12-21T12:01:08Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/eb3b72c1a124a964ea25f078ddcb415276176c87"
        },
        "date": 1797926024133,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.21,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 10.12,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.42,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.28,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.9,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 27.18,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 80.44,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 58.78,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 121.34,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "eb3b72c1a124a964ea25f078ddcb415276176c87",
          "message": "chore(deps): update softprops/action-gh-release action to v3.0.6",
          "timestamp": "2026-12-21T12:01:08Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/eb3b72c1a124a964ea25f078ddcb415276176c87"
        },
        "date": 1798012449984,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.27,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.91,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.29,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.22,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 24.73,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.43,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 46.56,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 53.3,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 139.42,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "eb3b72c1a124a964ea25f078ddcb415276176c87",
          "message": "chore(deps): update softprops/action-gh-release action to v3.0.6",
          "timestamp": "2026-12-21T12:01:08Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/eb3b72c1a124a964ea25f078ddcb415276176c87"
        },
        "date": 1798099097695,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 10.75,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 21.72,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 22.91,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.91,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.01,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 30.18,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 60.74,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 59.66,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 115.13,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "renovate[bot]",
            "username": "renovate[bot]",
            "email": "29139614+renovate[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Dawson Toth",
            "username": "dawsontoth",
            "email": "dawson@toth.support"
          },
          "id": "eb3b72c1a124a964ea25f078ddcb415276176c87",
          "message": "chore(deps): update softprops/action-gh-release action to v3.0.6",
          "timestamp": "2026-12-21T12:01:08Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/eb3b72c1a124a964ea25f078ddcb415276176c87"
        },
        "date": 1798185186532,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.48,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.86,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 11.09,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 23.93,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 24.44,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.35,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 78.83,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 53.52,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 163.89,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "01bff6df42582a11817255314f9c984f8c528910",
          "message": "Merge pull request #1556 from HarperFast/renovate/all-digests\n\nchore(deps): update pin digests",
          "timestamp": "2026-12-28T11:04:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/01bff6df42582a11817255314f9c984f8c528910"
        },
        "date": 1798469695356,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 13.29,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 14.95,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 21.57,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 28.9,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 28.01,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 26.23,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 51.77,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 58.91,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 102.22,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "01bff6df42582a11817255314f9c984f8c528910",
          "message": "Merge pull request #1556 from HarperFast/renovate/all-digests\n\nchore(deps): update pin digests",
          "timestamp": "2026-12-28T11:04:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/01bff6df42582a11817255314f9c984f8c528910"
        },
        "date": 1798530663525,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.5,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.37,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 12.77,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.9,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.38,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.23,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 38.44,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 121.77,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 46.12,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "01bff6df42582a11817255314f9c984f8c528910",
          "message": "Merge pull request #1556 from HarperFast/renovate/all-digests\n\nchore(deps): update pin digests",
          "timestamp": "2026-12-28T11:04:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/01bff6df42582a11817255314f9c984f8c528910"
        },
        "date": 1798617327668,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 7.28,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 11.75,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 13.08,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 26.92,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 27.98,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 50.95,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 25.7,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 127.79,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 54.69,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "01bff6df42582a11817255314f9c984f8c528910",
          "message": "Merge pull request #1556 from HarperFast/renovate/all-digests\n\nchore(deps): update pin digests",
          "timestamp": "2026-12-28T11:04:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/01bff6df42582a11817255314f9c984f8c528910"
        },
        "date": 1798703545042,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 8.9,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 16.32,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 20.75,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 24.59,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 25.11,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 23.53,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 46.82,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 112.44,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 43.85,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "01bff6df42582a11817255314f9c984f8c528910",
          "message": "Merge pull request #1556 from HarperFast/renovate/all-digests\n\nchore(deps): update pin digests",
          "timestamp": "2026-12-28T11:04:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/01bff6df42582a11817255314f9c984f8c528910"
        },
        "date": 1798789831500,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.17,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 8.45,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 9.64,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 39.68,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 43.97,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 22.26,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 38.29,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 154.69,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 37.89,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kris Zyp",
            "username": "kriszyp",
            "email": "kriszyp@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "01bff6df42582a11817255314f9c984f8c528910",
          "message": "Merge pull request #1556 from HarperFast/renovate/all-digests\n\nchore(deps): update pin digests",
          "timestamp": "2026-12-28T11:04:41Z",
          "url": "https://github.com/HarperFast/harper-pro/commit/01bff6df42582a11817255314f9c984f8c528910"
        },
        "date": 1798876145420,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "C read p99 — read only",
            "value": 6.22,
            "unit": "ms"
          },
          {
            "name": "B read p99 — read mostly",
            "value": 9.78,
            "unit": "ms"
          },
          {
            "name": "B update p99 — read mostly",
            "value": 10.79,
            "unit": "ms"
          },
          {
            "name": "A read p99 — update heavy",
            "value": 25.88,
            "unit": "ms"
          },
          {
            "name": "A update p99 — update heavy",
            "value": 26.43,
            "unit": "ms"
          },
          {
            "name": "F read p99 — read-modify-write",
            "value": 24.35,
            "unit": "ms"
          },
          {
            "name": "F rmw p99 — read-modify-write",
            "value": 40.61,
            "unit": "ms"
          },
          {
            "name": "E scan p99 — short ranges",
            "value": 149.47,
            "unit": "ms"
          },
          {
            "name": "E insert p99 — short ranges",
            "value": 37.44,
            "unit": "ms"
          }
        ]
      }
    ]
  }
}