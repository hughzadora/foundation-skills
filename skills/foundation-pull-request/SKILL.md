---
name: foundation-pull-request
description: Prepare and open a focused, ready-for-review GitHub pull request after final verification. Use when a substantial change has passed its verification phase and needs to be delivered through the repository's Git workflow.
---

# Pull request and delivery

Open a PR that allows another engineer or agent to understand and verify the change without asking the user to move prompts between tools.

## Before opening

1. Read the GitHub issue, approved intent/blueprint/design, prototype decision, implementation head, testing results, and verification report.
2. Confirm the final branch contains only the intended task. Inspect staged and unstaged changes. Preserve unrelated work.
3. Confirm the exact candidate head has passed the pre-PR gates in `foundation-verification` at the tier selected for the issue's actual hierarchy, scope, impact, acceptance criteria, and branch rules. Record required checks triggered only by a PR as pending and confirm they pass before merge. Do not require the full PR tier for every issue. If relevant changes occur after verification, rerun the invalidated checks for the new head.
4. Use a focused conventional title: `type(scope): subject`.
5. Do not create a draft PR unless the user or repository workflow explicitly requires one. Default to ready for review.

## PR body

Keep it concise and evidence-based, using the following sections where relevant:

- **Why:** link the issue and state the user outcome.
- **What changed:** summarize the production behavior and key design decisions.
- **Scope:** identify included and excluded work.
- **Tradeoffs:** record material choices and rejected alternatives.
- **Versioning:** when the requested delivery includes a version or release decision for a versioned artifact, link the reviewed version/changelog change and state the proposed SemVer bump; do not create the version tag before merge and exact target verification. If no such decision is part of the requested delivery, state versioning is N/A with the reason when relevant.
- **Blast Radius:** affected applications, packages, data, and integrations.
- **Verification:** exact checks run or reused and the candidate evidence revision, browser journeys and their trigger, user-test status, and review limitations. Name checks skipped or not applicable. State the issue's scope and why the selected verification covers it; do not describe an unrun full suite as required or passed.

Link the approved design and temporary prototype only when they help reviewers. Do not copy long reports into the PR body.

## Git hygiene

- On GitHub, load `foundation-project-operations` for the verified Issue–branch–PR chain, remote checks, merge confirmation, and safe cleanup.
- For other hosts, use the project's native Git and PR workflow. Keep one writer per branch/worktree and preserve unknown or unmerged work.
- Do not push, merge, deploy, release, or publish without the applicable authorization.

## Exit criteria

A ready-for-review PR exists, links to the originating issue, accurately reports verification and limitations, and the local/remote Git state is known.
