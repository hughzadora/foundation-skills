# Verification tiers and commit hygiene

Run the cheapest check that can catch a defect at the point where the defect can appear. Reserve the full suite for review-ready candidates. Tiers narrow scope; they never weaken a check, and a skipped check is reported as skipped, not as passing.

## Tiers

| Tier | When | Runs | Cost |
| --- | --- | --- | --- |
| 0. Editor and commit hygiene | Every save and commit | EditorConfig normalization; staged-only format and lint; Conventional Commit message check | Seconds |
| 1. Fast local | While editing | Formatter check, lint, type check, and unit tests for the affected files, package, or workspace | Seconds to a minute |
| 2. Affected scope | After a coherent change | Architecture and dead-code checks, documentation validation, and the affected workspace's build and integration tests | Minutes |
| 3. Full PR | Before opening or updating a PR | Whole-repository format, lint, type check, unit and integration tests, architecture, dead code, documentation, security, and production build; accessibility checks when the change is user-facing | Minutes |
| 4. UI and browser | Material UI or user-journey change, or an explicit acceptance requirement | Playwright against the production build, covering the main journey and relevant failure/recovery paths | Minutes |

Rules:

- A defect that a tier would catch must not be left for a later tier merely to save time. Move up a tier when the change crosses module boundaries, alters a public contract, or touches code with weak local coverage.
- Tier 3 is the review gate; do not run it on every save or commit. Tier 4 is conditional; do not run it for changes with no user-visible effect.
- Record which tiers actually ran, on which candidate, and which checks were skipped or not applicable, with a reason. "Full verification" is not a claim you can make from a checklist.

## EditorConfig baseline

Use EditorConfig for the properties every editor and tool must agree on, independent of language:

- UTF-8 encoding, LF line endings, a final newline, and trimmed trailing whitespace.
- Indentation size and tabs versus spaces, set per file type where the language convention differs.
- No blanket rules that fight the project's formatter. The formatter owns actual code formatting; EditorConfig owns the cross-editor baseline. Do not add a second formatter.

## Git hooks

Use Lefthook (or the repository's native hook manager) and Commitlint for Conventional Commits. Do not hand-roll hook scripts when a maintained hook manager is available.

- **pre-commit:** operate on the staged file list only. Format staged files and re-stage the formatter's changes through the hook manager's supported mechanism, then lint only those files. Guard the partial-staging case: when a file has both staged and unstaged hunks, format the staged content only (or warn and skip the file) so a whole-file re-stage cannot commit unstaged work. Do not run whole-repository lint, tests, or a build on every commit.
- **commit-msg:** run Commitlint against the message file. This validates the message format without a full lint or test run.
- **pre-push:** add only focused, fast checks that catch what pre-commit cannot, such as a type check or the unit tests for affected workspaces. Do not make it a second full PR suite.

Hooks improve consistency; they do not make a commit semantically atomic. Atomicity comes from coherent staging and a single-purpose commit. Never bypass a failing hook to land a change; fix the cause or narrow the check's scope correctly.

## Browser verification

- Keep Playwright available for meaningful UI and user-journey changes. Browser E2E is not part of the unconditional default path for work with no user-visible effect.
- Reuse an already-installed compatible browser and the persistent Playwright cache. Do not download a browser on every run or install one automatically during ordinary verification.
- If browser verification is materially required but no compatible browser is available locally, run it in CI as a fallback. Otherwise record it as not applicable or not run with a concrete reason.
- Do not make all E2E tests optional when a user-facing acceptance criterion explicitly requires them.
