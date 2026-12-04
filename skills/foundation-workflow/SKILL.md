---
name: foundation-workflow
description: Route substantial product and engineering work through Foundation's separate lifecycle skills. Use when a request involves a meaningful new feature, user-facing change, multi-step implementation, or coordinated delivery. Do not use for trivial one-pass fixes; use foundation-quick-change instead.
---

# Foundation workflow

This skill routes work. It does not contain the detailed instructions for each phase. Load and follow the named phase skill when entering that phase. Do not treat reading this router as completing the work.

## Classify first

- **Small change:** one obvious, low-risk change with a narrow diff. Use `foundation-quick-change`. Do not manufacture a prototype, design document, or phase checklist.
- **Substantial change:** new product behavior, meaningful UI/UX work, multiple modules, uncertain design, or work whose failure would materially affect users. Use the staged workflow below.
- **Bug fix or maintenance:** use the smallest applicable path. A behavior-preserving refactor uses `foundation-refactoring`; a defect uses focused reproduction, correction, and `foundation-verification`. Do not force a new-feature lifecycle onto maintenance.

If uncertain, choose the smaller process that still proves the outcome.

## Phase sequence

For substantial work, move through these distinct skills in order. Load one phase skill at a time. Keep each phase's detailed method in that skill, not duplicated here.

| Phase | Skill | Required handoff |
| --- | --- | --- |
| 1. Intent and distillation | `foundation-intent`, then `brainstorming` when material choices remain; `grilling` when explicitly requested | A concise intent brief with confirmed decisions, acceptance, constraints, non-goals, and unresolved product questions |
| 2. Rapid prototype | `foundation-prototype` | A disposable prototype or an evidence-backed reason it cannot answer a material question |
| 3. Design | `foundation-design` | A reviewable HTML design artifact for user-facing work, plus the approved interaction and visual contract |
| 4. First implementation | `foundation-implementation` | Working behavior matching the approved design and scope |
| 5. Integration and user testing | `foundation-integration-testing` | Integration/browser results, user-journey evidence, and an honest user-test status |
| 6. Code cleanup | `foundation-refactoring` | Simplified production code, necessary rationale comments, and applicable focused unit tests |
| 7. Second verification and inspection | `foundation-verification` | Fresh complete verification, manual artifact inspection, independent review, and remaining limitations |
| 8. Pull request | `foundation-pull-request` | A ready-for-review PR with traceable intent, decisions, artifacts, and evidence |

A phase may be skipped only when its skill's entry criteria do not apply. Record `N/A` and the concrete reason in the existing GitHub issue. Never silently skip a phase or claim a skipped check passed.

## Issue checklist

For substantial work, add this compact checklist to the existing GitHub issue. Mark a phase complete only when its output exists. Use `N/A — <reason>` for a genuinely inapplicable phase.

```markdown
- [ ] Intent distilled and decisions recorded
- [ ] Rapid prototype evaluated (or N/A with reason)
- [ ] HTML design reviewed and approved (or N/A with reason)
- [ ] First implementation complete; existing unit regression tests pass
- [ ] Integration and browser journeys pass; user-test status recorded
- [ ] Cleanup complete; focused unit tests added for new logic/edge cases (or N/A with reason)
- [ ] Second verification complete; human UI inspection complete (or N/A for non-user-facing work)
- [ ] Ready-for-review PR opened
```

Do not create a second tracker, a workflow database, or mandatory documents for each checkbox. Link the actual issue, design HTML, test evidence, and PR.

## Poteto / pstack integration

When the host has Poteto Mode/pstack, use its upstream playbooks for the matching work: Prototype for throwaway experiments, Feature for design ownership and implementation coordination, Refactoring for behavior-preserving cleanup, and Opening a PR for Git delivery. Use the relevant principle leaf skills rather than copying them into this repository. Do not modify pstack or require its Cursor-specific tools, Task model slugs, worker files, or control plugins. In other harnesses, the Foundation phase skills are the complete portable workflow.

Foundation's explicit user preferences take precedence where they differ from a generic playbook: first-pass implementation has no comments or new unit tests; integration/user testing precedes cleanup; cleanup adds necessary comments and focused unit tests; substantial UI design requires HTML review before implementation; and final human inspection is not replaced by agent simulation.

## Handoffs and continuity

- Use the existing GitHub issue as the durable workflow record. If the work has no issue, create one for a substantial change before implementation.
- Keep the phase checklist, approved decisions, links to temporary artifacts, verification evidence, and blockers in that issue. Do not create a second task database or a pile of mandatory documents.
- Each phase starts from the prior phase's actual artifact and decision record, not a summary invented from memory.
- A phase is complete only when its output exists and its exit condition is met. The next phase owns a fresh, narrow task brief pointing to those outputs.
- Preserve the approved scope. A discovery that changes product behavior returns to the relevant decision phase; it does not get silently implemented.
- Use the host's native Skill invocation when available. Otherwise read the exact phase `SKILL.md` and follow it. Never assume a skill ran merely because its name appears in this router.

## Small-project escape hatch

A trivial change is allowed to go straight from request to implementation and focused verification. The purpose of the lifecycle is to reduce rework and improve the product, not to add ceremony. If a phase produces no decision, evidence, or risk reduction, do not run it.
