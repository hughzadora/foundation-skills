---
name: foundation-project-operations
description: Manage Foundation delivery through GitHub Issues, linked branches, commits, PRs, and checks using Git and the GitHub CLI. Use before substantial GitHub work and to verify delivery and cleanup after a merge.
---

# GitHub project operations

Use the GitHub Issue as the task record. Labels identify type and area, optional priority labels follow repository conventions, and milestones group issues without tracking their individual status. Do not use GitHub Projects (classic or V2), a second tracker, a browser, or a desktop application for routine operations. Use Git and `gh`; do not request Projects access.

## Establish the issue and branch

1. Confirm the repository, target base, current branch, worktrees, and working-tree status. Inspect the issue, open or merged PRs, and existing issue-linked branches before creating anything. Resume recorded work rather than duplicating it. Do not write to a branch or worktree another writer owns; the issue is a record, not a lock.
2. Reuse or create the canonical issue with a searchable title, bounded scope, and observable acceptance criteria. Use `gh issue list`, `gh label list`, `gh issue create`, and `gh issue edit`. Apply the repository's existing type and area labels, priority if used, and milestone if applicable. Verify the resulting metadata with `gh issue view "$issue" -R "$repo" --json url,title,state,labels,milestone`. If a release or a paired repository has its own issue, cross-link it without treating it as the canonical issue for this change.
3. Verify the branch is linked before starting substantial implementation. From a clean checkout of the task repository, use the native commands below. Reuse a suitable existing branch shown by `--list`; if the host, permissions, or remote state prevents verifying the link, report the blocker instead of substituting a branch name or a comment for a GitHub relationship.

```sh
gh issue develop "$issue" -R "$repo" --list
# If no task branch exists, use the confirmed base and requested branch name:
gh issue develop "$issue" -R "$repo" --base "$base" --name "$branch" --checkout
gh issue develop "$issue" -R "$repo" --list
git status --short --branch
```

### Metadata fallback

For repository metadata without a suitable high-level command, use the documented GitHub API via `gh api`. For example, inspect existing milestones or set repository issue metadata only when authorized to make that change. The milestone field takes the repository-local **number**, not a title or global ID. Verify the result with a fresh read; never change repository settings or request a broader token just to make an example run.

```sh
gh api --paginate "repos/$repo/milestones?state=open" --jq '.[] | {number, title}'
gh api --method PATCH "repos/$repo/issues/$issue" -F "milestone=$milestone_number" --jq '.milestone | {number, title}'
gh issue view "$issue" -R "$repo" --json labels,milestone
```

## Deliver through a linked PR

- In the issue, record the current phase, approved decisions, artifacts, blockers, candidate SHA, actual verification results, and the next action. Keep durable handoff and resume state there, not in a local tracker.
- Inspect staged changes and make focused commits that reference the issue, for example `Refs #42` in the commit body (`Refs OWNER/REPO#42` across repositories). Verify the candidate before pushing.
- With authorization, push the issue-linked branch and open a PR against the intended base with `gh pr create`. Use `Closes #42` for a same-repository issue or `Closes OWNER/REPO#42` for a cross-repository issue when the PR should close it. Use a separate keyword for each issue to be closed. GitHub interprets closing keywords in the PR body when the PR targets the repository's default branch. For a non-default target or explicitly deferred closure, record the issue URL, expected closure path, and any missing native link; a text mention alone is not evidence of a closure link. Never change the intended base just to trigger closure.
- Include the candidate SHA, verification actually run, failures or missing checks, and relevant limitations. Compare `headRefOid` with the verified candidate SHA, and compare `closingIssuesReferences` against the canonical issue's URL; an issue number alone is ambiguous across repositories. If the candidate changed, reverify it before delivery. If an expected link is missing, correct and recheck it before claiming the delivery chain is linked.

```sh
gh pr view "$pr" -R "$repo" --json url,state,baseRefName,headRefName,headRefOid,closingIssuesReferences,statusCheckRollup
gh pr checks "$pr" -R "$repo" --required
```

Use the configured rules for the target branch and distinguish passing, pending, failing, and unreported checks. An empty check list or a mergeable PR is not proof that checks passed. Do not bypass required checks or merge without the applicable authorization. When authorized, use the repository's allowed merge method and pass `--match-head-commit "$candidate_sha"` to `gh pr merge` so a changed PR head cannot be merged on stale evidence.

## Verify merge and clean up

- Before marking the task complete, recheck the issue-linked branch, applicable PR closing reference, and final candidate checks. After merge, verify the PR state and merge SHA with `gh pr view "$pr" -R "$repo" --json state,mergeCommit,mergedAt` and confirm the actual issue state with `gh issue view "$issue" -R "$issue_repo" --json url,state,closedAt`. Closed without merge, merged with the issue still open, and merged with the issue closed are different outcomes.
- If the issue is still open, check the recorded closure path. For a non-default target, carry the change through the intended follow-up to the default branch, or, when authorized and all acceptance criteria are met, document the merged PR in the issue and close it with `gh issue close "$issue" -R "$issue_repo" --reason completed`. Recheck the issue state. If closure is deferred, blocked, or not authorized, keep the issue open and record what remains; do not call delivery complete.
- Verify branch and worktree ownership with `git worktree list` and `git status`. Remove only task-owned, merged, clean worktrees and branches with non-forcing Git commands after confirming they contain no unpreserved work. If safe deletion refuses (for example after a squash merge) or ownership is unclear, leave the ref intact and explain why. Preserve the delivery evidence before removing an issue-linked branch.
