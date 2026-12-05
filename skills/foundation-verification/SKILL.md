---
name: foundation-verification
description: Run a scope-appropriate second verification pass after implementation and cleanup. Use before opening a pull request for substantial work to verify the affected artifact, inspect applicable UI and diff, and obtain independent review when warranted.
---

# Second verification and inspection

This is the final quality pass. Verify the exact committed candidate, not an earlier working state or cached proxy.

## Process

1. Read the canonical issue's actual parent/child relationships, approved scope and contracts, downstream dependents, candidate SHA, required branch checks, and existing evidence. Compare the complete diff with its intended base. Check scope, unrelated changes, generated files, comments, suppressions, secrets, dependency and license changes. When the diff alters product behavior, data or API contracts, or architecture boundaries, load `foundation-documentation` and run the relevant documentation validation and index-freshness check; confirm the owning Markdown and embedded diagrams changed with it, and that superseded documents are archived and linked rather than silently rewritten.
2. Choose the smallest verification set that covers the issue's acceptance criteria and actual blast radius. A documentation-only issue runs its relevant schema, index, and Markdown checks. A shared-contract issue also tests the contract and affected callers/dependencies; if it needs to change a parent-approved contract, stop and record the decision and downstream evidence impact in the parent issue first. A parent integration candidate runs the combined checks appropriate to all included child scopes. An independent change may escalate to the full PR tier when its stated risk warrants it. Reuse evidence only while its candidate and relevant scope remain unchanged. Always run required branch checks. For JS/TS projects, include configured `dependency-cruiser` and `Knip` checks when architecture/dead-code scope is affected or the integration tier requires them; for Python projects, use configured `import-linter` and `Vulture` under the same rule. Do not install tools for an unrelated language or add a custom verification framework when native tools already cover the requirement. Review findings before removal and record checks run, reused, stale, or skipped with reasons.
3. Run browser checks against the production build or the closest real deployment artifact only when the change materially affects UI or a user journey, or when an acceptance criterion requires them. Reuse an installed compatible browser and the persistent Playwright cache; do not download a browser during verification. Exercise the main user journey and relevant failure/recovery paths. When browser checks are not applicable, record that with a reason.
4. Inspect the artifact affected by the change. For UI changes, check the rendered product at representative desktop and mobile sizes for hierarchy, spacing, typography, responsive behavior, keyboard focus, reduced motion, empty/error states, and consistency with the approved HTML design. Inspect rendered documentation when its acceptance requires it; do not inspect unrelated application UI.
5. Review the final code for unnecessary complexity, hardcoding, duplicated logic, hidden fallbacks, unsafe boundaries, unhandled concurrency, weak assertions, and unused dependencies.
6. Obtain a genuinely independent review for consequential work when an available fresh agent can inspect the actual diff. Keep standards and spec/behavior review separate. If no independent reviewer is available, state that limitation and perform the available deterministic checks.
7. Distinguish agent-run browser inspection from actual human review. For substantial user-facing work, a human must inspect the real running artifact before the work is declared complete. An agent screenshot review is not a human inspection. If a human inspection has not happened, report it as outstanding and do not claim the final acceptance gate is complete. For non-user-facing work, mark human UI inspection N/A with a reason.
8. Fix actionable findings, then rerun the checks affected by those fixes. Verify the exact final head.

## Report

Record the tested commit, issue level and scope, checks run or reused with their evidence revision, stale evidence, browser scenarios and their trigger, accessibility results, independent review status when warranted, manual-inspection status when applicable, user-testing status, and unresolved limitations in the GitHub issue. Name any check that was skipped or not applicable and why.

## Exit criteria

Before PR handoff, all applicable pre-PR checks pass on the final candidate, required artifacts have been inspected, and actionable review findings are resolved or explicitly accepted. Record required checks that can only start after the PR opens as pending, not passed. They must pass for the candidate before merge. Disclose missing human or user validation, but do not treat disclosure as satisfying a required gate: if required human inspection, approval, or representative-user evidence is missing, record it as pending and stop final acceptance and handoff to `foundation-pull-request`. Safe independent work may continue when it does not claim the missing gate passed. For non-user-facing work, mark human UI inspection N/A with a reason.
