# SEO Intelligence (AOGE persistent memory)

The live copy of this folder is on the **`aoge-memory`** branch. Scheduled AOGE tasks read and write it there
(see `.claude/aoge/RUNBOOK.md`). The copy on `main` is only the empty skeleton the branch is first created from.

| Path | Owner task | Content |
|---|---|---|
| `technical/` | Technical SEO Health (72 h) | baseline, audit history, open issues, change log, reports |
| `growth/` | SEO & GEO Growth (weekly) | keyword opportunities, weekly performance, experiments, AI visibility, leads, backlog |
| `competitive/` | Competitive Intelligence (14 d) | competitor universe, gaps, market / country / industry scores |
| `authority/` | Authority & Growth Audit (monthly) | scorecard, entity authority, PR, data products, revenue, roadmap |
| `master-scorecard.json` | all | latest score per task |
| `shared-backlog.json` | all | deduplicated cross-task backlog (`id`, `source_task`, `title`, `evidence`, `impact`, `confidence`, `effort`, `risk`, `status`) |
| `execution-log.json` | all | one entry per run, including skipped/deferred runs |
| `lock.json` | all | cross-session execution lock (`{}` = free) |

Only aggregated, anonymised data may be stored here. No credentials, personal data, confidential prices or private records.
