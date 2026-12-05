---
name: foundation-implementation
description: Implement the approved design and intent as the first working production pass. Use after the intent and design phases are complete for substantial feature work; keep this pass focused on behavior rather than cleanup or test scaffolding.
---

# First implementation pass

Implement the approved behavior in the existing project. The design and intent brief are the contract; do not reinterpret them while coding.

## Rules for this pass

- Inspect the affected code and current tests before editing. Follow upstream APIs, project conventions, and existing architecture.
- Name the relevant data shapes and state ownership before writing logic. Use the project's native framework, components, types, and tooling.
- Build the smallest complete working slice. Do not add speculative features, compatibility layers, abstractions, or alternate implementations.
- Do not add comments or new unit tests in this first pass. The later cleanup phase owns necessary rationale comments and focused unit-test coverage. Keep the implementation readable through names, types, and structure.
- Run the existing relevant unit-test suite as regression coverage to ensure prior behavior remains intact. Do not substitute lint or type checking for behavior tests.
- When applicable architecture contracts are already configured, run `dependency-cruiser` for JavaScript/TypeScript or `import-linter` for Python while adding imports. Respect approved dependency directions and resolve any newly introduced cycles before handoff. Do not add these tools solely for a small feature; record existing baseline failures rather than expanding scope.
- Do not expand this phase into integration-test design, broad code cleanup, or final review. Those have separate phases.
- If the existing unit tests expose a regression, fix it before continuing. Do not weaken or delete assertions to make the run green.
- The primary agent owns the design, scope, integration, and final verification. Delegate implementation only when work can be isolated into a precise task with named files, data shapes, and observable success criteria. Keep one writer per branch/worktree.
- Preserve unrelated working-tree changes and use task-scoped Git branches/worktrees only when isolation is useful.

## Exit criteria

The approved behavior is implemented in production code, existing relevant unit tests pass, and the working diff is focused. Record the implementation head and any known gaps in the GitHub issue, then hand off to `foundation-integration-testing`.
