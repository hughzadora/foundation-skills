---
name: foundation-quick-change
description: Handle a trivial, low-risk, one-step change without the full staged lifecycle. Use for small obvious fixes, copy changes, narrow maintenance, and mechanical edits where brainstorming, prototyping, and design add no value.
---

# Quick change

Use one direct implementation-and-verification pass for a small change.

1. Confirm the request is narrow, low-risk, and has one obvious approach. If it changes product behavior, crosses modules, or has material design uncertainty, route to `foundation-workflow`.
2. Inspect the affected code and current tests. Make the smallest correct change using the project's existing conventions and tools.
3. Do not add routine comments or speculative abstractions. Add or update a focused test when the change itself needs one; this quick path does not prohibit necessary tests.
4. Run the relevant existing checks at the fast-local or affected-scope tier and inspect the final diff. Do not run the entire staged lifecycle or unrelated full-suite checks without a reason; browser checks are conditional on a user-visible change or an explicit acceptance requirement.
5. Report the change, actual checks, and any limitation. Use the repository's normal GitHub issue/PR workflow when the change requires review.
