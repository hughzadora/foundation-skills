---
name: foundation-pull-request
description: Prepare and open a focused, ready-for-review GitHub pull request after final verification. Use when a substantial change has passed its verification phase and needs to be delivered through the repository's Git workflow.
---

# Pull request and delivery

Open a PR that allows another engineer or agent to understand and verify the change without asking the user to move prompts between tools.

## Before opening

1. Read the GitHub issue, approved intent/design, prototype decision, implementation head, testing results, and verification report.
2. Confirm the final branch contains only the intended task. Inspect staged and unstaged changes. Preserve unrelated work.
3. Confirm the exact candidate head has passed `foundation-verification`. If code changes after verification, rerun affected checks before opening the PR.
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
- **Verification:** exact checks, browser journeys, user-test status, and review limitations.

Link the approved design and temporary prototype only when they help reviewers. Do not copy long reports into the PR body.

## Git hygiene

- Push the task branch and open the PR against the correct base.
- Keep one writer per branch/worktree. Do not create redundant branches or worktrees.
- After merge, remove only task-owned merged worktrees and branches, using safe native Git operations. Never force-clean or discard unknown work.
- Do not merge, deploy, release, or publish without the required authorization.

## Exit criteria

A ready-for-review PR exists, links to the originating issue, accurately reports verification and limitations, and the local/remote Git state is known.
