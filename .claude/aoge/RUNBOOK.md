# AOGE run protocol (shared by all scheduled tasks)

Follow these steps in order. `GOVERNANCE.md` rules always apply. `<task>` is the task slug
(`technical`, `growth`, `competitive`, `authority`).

## 0. Cadence gate
The scheduled prompt may contain a cadence gate (date check). Apply it first; if it says skip,
end the run immediately with `SKIPPED (cadence gate)` — no further tool calls.

## 1. Workspace
- The repository must be in the working directory. If it is missing, call `add_repo` for it and clone it.
- `git fetch origin main` and `git fetch origin aoge-memory` (the second may fail on the first ever run).
- Memory checkout: `git worktree add ../aoge-memory origin/aoge-memory -B aoge-memory`.
  If the branch does not exist yet: `git worktree add ../aoge-memory origin/main -B aoge-memory`
  and create the `seo-intelligence/` skeleton (see `seo-intelligence/README.md` on main, or create the folders from the spec).
- You are explicitly authorised to push to exactly two kinds of branch: `aoge-memory` (only files under
  `seo-intelligence/`) and `aoge/<task>-YYYYMMDD` implementation branches. Never push directly to `main`;
  `main` changes only by merging a low-risk PR (GOVERNANCE.md auto-merge policy) or its revert.

## 2. Lock
- Read `../aoge-memory/seo-intelligence/lock.json`.
- If it is held by another task and `started_at` is less than 6 hours old: append a `deferred` entry to
  `execution-log.json`, commit, push, and end the run with `DEFERRED (lock held by <task>)`.
- Otherwise write `{"task": "<project>-<task>", "started_at": "<ISO time>", "session": "<id if known>"}`,
  commit, push. If the push is rejected, fetch, re-check the lock once, then proceed or defer.

## 3. Read memory
Read `master-scorecard.json`, `shared-backlog.json`, the last entries of `execution-log.json`,
every file in `seo-intelligence/<task>/`, and the latest report of each other task. Note open AOGE pull
requests (GitHub) so you do not duplicate or conflict with them.

## 3b. Search Console / GA4 data
Scheduled sessions in this account cannot attach connectors. If GSC/GA4 connector tools are not available,
use the newest `seo-intelligence/data-feed/gsc-ga4-YYYY-MM-DD.json` on `aoge-memory` (written weekly by the
"AOGE - GSC/GA4 Data Feed" task). Report its date and limitations; never present it as live or complete data.

## 4. Work
Execute the task spec. Run deterministic scripts (`npm run …`, `scripts/`) before AI analysis.
Delegate collection and classification to the Haiku subagents in `.claude/agents/` — only those needed,
max three in parallel. The primary model keeps diagnosis, decisions, implementation and QA.

## 5. Implementation (only if the spec allows and evidence supports it)
- Branch `aoge/<task>-YYYYMMDD` from `origin/main`. Keep the change scoped.
- Run the build/lint/tests listed in the spec. If critical tests fail, do not open a "success" PR; report the failure.
- Split the work: low-risk fixes (GOVERNANCE.md definition) in one branch, everything else in another.
- Low-risk branch: open a ready PR `AOGE auto-fix: …`, wait for checks, squash-merge, verify the production deployment
  and the changed URLs; on failure open and merge a revert PR at once.
- Other branch: open a **draft** PR. Body: evidence, expected impact, measurement window, tests run. Do not merge it.
- Record every merge and revert in `technical/change-log.json` (or the task's history file) and in the report.

## 6. Write memory
- Update the task's JSON files (keep schemas stable; append history rather than overwrite).
- Write `seo-intelligence/<task>/reports/YYYY-MM-DD.md` (Turkish report).
- Update `master-scorecard.json` (this task's score + date) and `shared-backlog.json` (dedupe by id).
- Append to `execution-log.json`: date, task, model, subagents used, data sources, outcome, PR links.
- Release the lock (write `{}` to `lock.json`). Commit on `aoge-memory` and push (retry with
  `git pull --rebase` once on rejection). Only `seo-intelligence/` may change on this branch.
- If nothing changed materially, still log the run and keep the report short (NO MATERIAL CHANGE); no code commit.

## 7. Final message
End with the Turkish report required by the spec. Separate measured facts, estimates and recommendations.
List missing integrations and exactly what the owner must do to enable them.
