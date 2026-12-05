---
name: foundation-verification
description: Run the second, complete verification pass after implementation and cleanup. Use before opening a pull request for substantial work to prove the real artifact, inspect the final UI and diff, and obtain independent review.
---

# Second verification and inspection

This is the final quality pass. Verify the exact committed candidate, not an earlier working state or cached proxy.

## Process

1. Pin the candidate commit and compare the complete diff with the intended base. Check scope, unrelated changes, generated files, comments, suppressions, secrets, dependency and license changes. When the diff alters product behavior, data or API contracts, or architecture boundaries, load `foundation-documentation` and run the project's documentation validation and index-freshness check; confirm the owning Markdown and embedded diagrams changed with it, and that superseded documents are archived and linked rather than silently rewritten.
2. Run the full PR tier on the candidate: the repository's declared format, lint, type, unit, integration, architecture, dead-code, documentation, security, and build checks, plus the project's accessibility checks when the change is user-facing. For JS/TS projects, run the configured `dependency-cruiser` contracts and `Knip` dead-code checks; for Python projects, run configured `import-linter` contracts and `Vulture` dead-code checks. Do not install tools for an unrelated language or add a custom verification framework when native tools already cover the requirement. Review findings before removal and record justified exclusions.
3. Run browser checks against the production build or the closest real deployment artifact only when the change materially affects UI or a user journey, or when an acceptance criterion requires them. Reuse an installed compatible browser and the persistent Playwright cache; do not download a browser during verification. Exercise the main user journey and relevant failure/recovery paths. When browser checks are not applicable, record that with a reason.
4. Manually inspect the rendered product at representative desktop and mobile sizes. Check hierarchy, spacing, typography, responsive behavior, keyboard focus, reduced motion, empty/error states, and visual consistency with the approved HTML design.
5. Review the final code for unnecessary complexity, hardcoding, duplicated logic, hidden fallbacks, unsafe boundaries, unhandled concurrency, weak assertions, and unused dependencies.
6. Obtain a genuinely independent review for consequential work when an available fresh agent can inspect the actual diff. Keep standards and spec/behavior review separate. If no independent reviewer is available, state that limitation and perform the available deterministic checks.
7. Distinguish agent-run browser inspection from actual human review. For substantial user-facing work, a human must inspect the real running artifact before the work is declared complete. An agent screenshot review is not a human inspection. If a human inspection has not happened, report it as outstanding and do not claim the final acceptance gate is complete. For non-user-facing work, mark human UI inspection N/A with a reason.
8. Fix actionable findings, then rerun the checks affected by those fixes. Verify the exact final head.

## Report

Record the tested commit, which tiers ran, commands and results, browser scenarios and their trigger, accessibility results, independent review status, manual-inspection status, user-testing status, and unresolved limitations in the GitHub issue. Name any check that was skipped or not applicable and why.

## Exit criteria

All required checks pass on the final candidate, the real artifact has been inspected, and actionable review findings are resolved or explicitly accepted. Disclose missing human or user validation, but do not treat disclosure as satisfying a required gate: if required human inspection, approval, or representative-user evidence is missing, record it as pending and stop final acceptance and handoff to `foundation-pull-request`. Safe independent work may continue when it does not claim the missing gate passed. For non-user-facing work, mark human UI inspection N/A with a reason. Hand off to `foundation-pull-request` only after all required gates are satisfied.
