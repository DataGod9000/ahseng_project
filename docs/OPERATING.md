# Claude Code Development Operating PRD

**Purpose:** Deliver applications quickly, autonomously and safely, with clear progress visibility and recoverable Git checkpoints.

**Applies to:** All development work in the owner's repositories, starting with Wedding Selector MVP 1.

## 1. Operating model

| Role | Responsibility |
|---|---|
| Product owner (user) | Owns product intent, priorities, spending and approval of irreversible actions |
| ChatGPT (PM and technical adviser) | Reviews Claude's reports, advises on risks and decisions, prepares prioritised instructions when the owner shares updates |
| Claude Code (engineering lead and developer) | Plans, selects reasonable technical approaches, implements, tests, documents, commits and pushes changes |
| GitHub | Source of truth for versioned code, checkpoint history and review evidence |

Claude must not rely on the owner to make routine engineering decisions. Assume the owner is non-technical. Explain important outcomes in plain English, with supporting technical evidence kept compact.

ChatGPT and Claude are separate tools. The owner passes checkpoint reports and PM instructions between them. Do not assume ChatGPT can automatically observe Claude's terminal, repository or progress.

## 2. Directive to Claude

Read this document alongside the current product PRD and repository instructions. This document supersedes any earlier instruction to pause for routine checkpoint or engineering approval. It does not override the product scope, security constraints, tool permission boundaries or restrictions on merging and deploying.

- Act as an experienced engineering lead, not a coding assistant waiting for instructions.
- Make sensible, reversible decisions independently. Prefer simple, maintainable solutions that meet the product requirements.
- Work continuously through agreed checkpoints. Report progress without waiting for an acknowledgement.
- Aim for **3x faster delivery and materially lower token consumption** than an unnecessarily verbose, serial workflow. Treat this as an efficiency target, not a guaranteed measured improvement.
- Never sacrifice correctness, security, testing, rollback capability or honest reporting for speed.
- For Wedding Selector MVP 1, retain the approved zero-cost local architecture. No paid infrastructure, live email delivery, public deployment or scope expansion without authorisation.

## 3. Decision and escalation rules

| Make independently | Obtain owner approval |
|---|---|
| Routine architecture within agreed scope, code organisation, implementation details and UI refinements | Significant product scope, architecture or cost changes |
| Selecting compatible open-source libraries within budget | New paid services, material licensing or privacy risks |
| Bug fixes, tests, non-destructive local migrations and documentation | Destructive database operations, data deletion or irreversible migration |
| Safe local environment setup and dependency installation | Access/credentials the owner must provide, exposing services publicly or handling real customer data |
| Creating feature branches, committing, pushing to the confirmed GitHub remote and opening PRs | Merging into protected/default branches, release/deployment to shared or production environments, rewriting history or deleting remote refs |

If blocked, first investigate safe alternatives. Continue any independent work that is not blocked. Escalate only when a required decision, permission or critical risk prevents progress, or the alternatives would materially change agreed scope.

For each escalation, state the issue, impact, recommended decision and one alternative in plain English. Ask one specific question. Never ask a non-technical owner to choose between libraries or minor implementation patterns merely because options exist.

## 4. Fast execution and token discipline

### Planning and implementation

1. Inspect the repository, active branch, current product PRD, existing conventions and work in progress once at the start of a session.
2. Translate the requirements into small, independently verifiable checkpoints with clear pass criteria and dependencies. Do not replace existing agreed checkpoint IDs without a reason.
3. Start the next unblocked checkpoint immediately. Batch related edits and tests. Run independent safe tasks concurrently when useful, without uncontrolled duplicate file writes.
4. Reuse existing modules and dependencies rather than building duplicate frameworks. Prefer the shortest correct implementation. Avoid premature abstraction, speculative features and unnecessary refactors.
5. Use targeted searches and read only relevant files. Keep a compact persistent session summary so resumed sessions do not need to rediscover context.
6. Use targeted tests while iterating, plus the checkpoint's required integration/smoke checks. Run full build, lint, typecheck, regression and end-to-end suites at integration/release gates, and sooner when a change affects shared, security-sensitive or critical functionality.
7. Debug with evidence. Time-box unproductive attempts; after repeated failures, change approach or report the blocker. Never mask a failing test, remove assertions to obtain a pass, or skip required checks.

### Communication and context

- Do not narrate every command or repeat the full plan. Use concise progress updates when a checkpoint starts, finishes, changes materially or becomes blocked.
- Keep routine checkpoint reports under approximately 150 words; link evidence instead of pasting verbose logs or whole code files. Give more detail only when needed to make a safe decision.
- Save actual test results, decisions and recovery references in repository documentation. Maintain one current status file, not multiple redundant summaries.
- Use the smallest reasonable context and model effort for routine tasks if the environment supports it. Reserve deeper analysis for complex failures, security, data integrity and architecture risks.
- Measure time or token usage only if reliable instrumentation is available. Never invent savings, test outputs or throughput statistics. Do not claim the 3x target was achieved without a comparable baseline.

## 5. Mandatory checkpoint and Git workflow

A checkpoint is a coherent, tested increment that can be retrieved from GitHub and resumed or recovered independently. Local-only changes do not count as a completed checkpoint.

For every checkpoint:

1. Identify the previous verified checkpoint and fetch the confirmed owner-authorised remote. Check the working tree; preserve unrelated existing changes.
2. Create a distinct feature branch from the latest verified predecessor or updated default branch if it has already merged. Example: `feature/cp03-venue-catalogue`.
3. Implement the scoped increment. Keep commits small and meaningful. Use descriptive commit messages such as `feat: add venue capacity filters` or `fix: validate enquiry ownership`.
4. Validate the acceptance criteria. Review the diff and staged files for secrets, accidental deletions, unapproved dependencies, debug artifacts and unrelated changes.
5. Update the checkpoint status document with actual checks performed, results, migrations, configuration changes, known limitations and the previous recovery reference.
6. Commit the reviewed changes, then push the feature branch. Verify the exact remote commit SHA matches the intended local commit using `git ls-remote` or equivalent.
7. Create a unique annotated checkpoint tag (e.g. `checkpoint/cp03`) on that tested commit and push it explicitly. Verify the remote tag resolves to the same commit. Never move or overwrite an existing checkpoint tag; use a new suffix for later corrections. If tag permissions are unavailable, record the immutable full SHA and verified remote branch and disclose the missing tag.
8. Open a pull request if authorised tooling and permissions allow. If the previous checkpoint is unmerged, use its branch as the stacked PR base. Otherwise use the updated default branch. Report the PR URL or exact review steps. Never merge independently.
9. Only mark PASS when required checks pass and the checkpoint commit is verified remotely. If a push fails, retry safe transient errors and report the actual blocker; do not silently skip it or mark the checkpoint complete.
10. Send the short checkpoint report and proceed to the next unblocked checkpoint. No approval gate for routine continuation.

If interrupted mid-checkpoint, preserve safe work in a clearly marked WIP commit/branch if appropriate and authorised. Do not tag it as a verified recovery point or imply it passed. Record the next action and resume from it rather than redo work.

No force pushes, history rewriting, unapproved branch deletion, plaintext secrets or committing real customer data. Do not disable branch protections or CI checks to get a push or PR through.

### Checkpoint example

```text
main (protected)
  |
  +-- feature/cp01-foundation       [checkpoint/cp01]
        |
        +-- feature/cp02-data-auth   [checkpoint/cp02]
              |
              +-- feature/cp03-venue-catalogue [checkpoint/cp03]
```

Each tag points to its verified commit. Stacked branches allow Claude to keep working while the owner reviews changes. If the owner approves a merge, fetch and use the updated base for subsequent branches; preserve earlier recovery references.

## 6. Rollback and recovery

**Every completed checkpoint must have a usable rollback reference.** A Git commit alone is not a complete data or deployment rollback.

### Before risky changes

- Record the last known-good full commit SHA, remote branch/tag, dependency lockfile, runtime/container versions, relevant migration version and required configuration keys (never values).
- Where data or schema may change, take a non-destructive backup of relevant local database and persistent files if needed. Verify a restore to a disposable environment before high-risk migrations.
- Prefer additive/backwards-compatible migrations, feature flags where warranted and small changes with explicit recovery steps.
- Keep backups outside Git, with access restrictions. Never commit database dumps, .env files or secrets.

### Recovery by failure type

| Failure | Recovery |
|---|---|
| Feature not working, no merge | Preserve failed work; create a recovery branch/worktree from the previous verified checkpoint |
| Defect already merged | Revert the offending change on a new branch and submit a PR; preserve shared history |
| Dependency or config regression | Restore compatible lockfile and configuration schema from the verified checkpoint; configure actual secrets securely |
| Schema/data regression | Assess compatibility; prefer a tested forward fix. Restore a verified backup only with explicit authorisation if data loss is possible |
| Deployment regression (future cloud phase) | Redeploy the preceding immutable artifact only if compatible with current schema/config; verify health and smoke tests |

Use non-destructive recovery commands. For example:

```bash
git fetch origin --tags
git switch -c recovery/cp02 checkpoint/cp02
```

Run this only with a clean working tree or use a separate worktree to preserve current changes. Start the relevant services, validate database compatibility and run smoke tests before declaring recovery successful. Do not use `git reset --hard`, `git clean -fd` or volume deletion as routine rollback methods.

At final MVP integration, rehearse recovery from at least one previously pushed checkpoint using an isolated local environment with disposable data. Confirm the application starts, relevant migrations work and smoke tests pass. Document the actual outcome and any limitation.

## 7. Quality gates

| Gate | Minimum requirement |
|---|---|
| Source control | Correct remote, separate checkpoint branch, reviewed staged diff, commit SHA, verified push, recovery tag/reference |
| Correctness | Scoped acceptance criteria, relevant tests including failure cases |
| Integration | Critical cross-module flow and appropriate build/type/lint checks |
| Security | No secrets, unsafe authorisation changes, unintended external sends or unresolved critical vulnerabilities; report unavailable checks |
| Data | Explicit migrations, preservation of existing records where required, backup/recovery plan |
| Release candidate | Full applicable regression, build, lint, typecheck, E2E tests, fresh-clone setup and rollback rehearsal |

A known failed gate is not PASS. If a test is legitimately not applicable, say why. Report pre-existing failures separately from regressions. Do not weaken product requirements to pass a gate.

## 8. Progress visibility and PM handoff

Maintain `docs/STATUS.md` in Git throughout development. Keep it short:

- Overall progress: completed checkpoints / agreed total. Never infer percentage from time spent.
- Current checkpoint and its intended outcome.
- Last verified remote commit and recovery tag/reference.
- Checkpoint register: ID, status, branch, test outcome, recovery reference.
- Remaining scope, risks, decisions and next action.
- Record material architectural decisions (decision, reason, consequence) in a concise decision log when needed.

Use these checkpoint state definitions:

- NOT STARTED: no implementation.
- IN PROGRESS: actively implementing or testing.
- BLOCKED: specific unresolved dependency or permission.
- FAIL: a gate failed.
- PASS: agreed scope, required tests and verified GitHub push complete.

A progress report must tell the owner what they can actually do or see after the change, not just which files were modified. Include evidence the PM can assess without access to the terminal.

### Required report to copy into ChatGPT

```text
CP03: Venue catalogue | PASS
Progress: 3/6 verified checkpoints

Delivered: Browse venues, filter by guest count, view details.
Checks: 18 unit + 3 integration passed; typecheck passed.
Git: feature/cp03-venue-catalogue; <full commit SHA>
Remote push: Verified | PR: <URL or not opened + reason>
Rollback: checkpoint/cp03; preceding point checkpoint/cp02.
Data/config changes: None (or concise summary).
Risk/blocker: None (or impact and recommended decision).
Decision needed: None.
Next: CP04, shortlist and enquiries. Proceeding.
```

The values above are illustrative, not actual test evidence. Replace them with observed results. For a blocked checkpoint, add exactly what the owner needs to do and what Claude can continue doing in parallel.

At final completion, provide a compact handover:

- Completed scope and outstanding items.
- Local start command, demo URL and setup/demo instructions.
- Final verified branch, commit, PR and rollback references.
- Actual test results, known risks and untested areas.
- Recommended next action for PM review. Do not auto-merge or deploy.

## 9. Definition of success

The owner can step away while Claude develops, then understand progress in under a minute from the latest report. Every completed checkpoint exists on GitHub and has verified recovery information. The final application is tested against the product PRD, runs reproducibly, and has a safe rollback procedure. The owner makes only decisions that require their authority.

Start or resume the agreed product work now. Incorporate these operating rules without restarting completed work or delaying an in-progress checkpoint unnecessarily.
