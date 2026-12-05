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

## Choose the project entry path

- **New project:** continue with the phase sequence below.
- **Existing project migration:** inspect the existing issue and recorded migration evidence first. If migration is incomplete or its evidence is stale for the approved scope/candidate, load `foundation-migration`; otherwise resume at the first applicable phase that is not complete and whose entry criteria are satisfied. Migration owns inventory, explicit Owner disposition, rollback protection, and migration verification. Do not duplicate migration instructions or repeat a completed migration with valid evidence.

## Phase sequence

For substantial work, move through these distinct skills in order. Load one phase skill at a time. Keep each phase's detailed method in that skill, not duplicated here.

| Phase | Skill | Required handoff |
| --- | --- | --- |
| 1. Intent and distillation | `foundation-intent`, then `brainstorming` when material choices remain; `grilling` when explicitly requested | A concise intent brief with confirmed decisions, acceptance, constraints, non-goals, and unresolved product questions |
| 2. Product blueprint | `foundation-blueprint` | One diagram-first product Markdown the Owner has approved, or `N/A` with a reason |
| 3. Rapid prototype | `foundation-prototype` | A disposable prototype or an evidence-backed reason it cannot answer a material question |
| 4. Design | `foundation-design` | A reviewable HTML design artifact for user-facing work, plus the approved interaction and visual contract |
| 5. First implementation | `foundation-implementation` | Working behavior matching the approved design and scope |
| 6. Integration and user testing | `foundation-integration-testing` | Integration/browser results, user-journey evidence, and an honest user-test status |
| 7. Code cleanup | `foundation-refactoring` | Simplified production code, necessary rationale comments, and applicable focused unit tests |
| 8. Second verification and inspection | `foundation-verification` | Fresh complete verification, manual artifact inspection, independent review, and remaining limitations |
| 9. Pull request | `foundation-pull-request` | A ready-for-review PR with traceable intent, decisions, artifacts, and evidence |

A phase may be skipped only when its skill's entry criteria do not apply. Record `N/A` and the concrete reason in the existing GitHub issue. Never silently skip a phase or claim a skipped check passed.

## Issue checklist

For substantial work, add this compact checklist to the existing GitHub issue. Mark a phase complete only when its output exists. Use `N/A — <reason>` for a genuinely inapplicable phase.

```markdown
- [ ] Intent distilled and decisions recorded
- [ ] Product blueprint approved by the Owner (or N/A with reason)
- [ ] Rapid prototype evaluated (or N/A with reason)
- [ ] HTML design reviewed and approved (or N/A with reason)
- [ ] First implementation complete; existing unit regression tests pass
- [ ] Integration journeys pass; browser tier run or N/A with reason; user-test status recorded
- [ ] Cleanup complete; focused unit tests added for new logic/edge cases (or N/A with reason)
- [ ] Second verification complete at the full PR tier; browser tier run or N/A with reason; human UI inspection complete (or N/A for non-user-facing work)
- [ ] Ready-for-review PR opened
```

Do not create a second tracker, a workflow database, or mandatory documents for each checkbox. Link the actual issue, design HTML, test evidence, and PR.

- **Versioning:** when the requested delivery includes a version or release decision for a versioned artifact, consult `foundation-versioning` before final verification so the authoritative version and applicable changelog change are part of the verified candidate and can be reviewed with the PR. If no version or release decision is part of the requested delivery, do not add one solely because the artifact has a version source. Create an annotated version tag only after the accepted change is merged and the exact verified commit is known. This is not a required release process for trivial or unversioned changes.

## Poteto / pstack integration

When the host has Poteto Mode/pstack, use its upstream playbooks for the matching work: Prototype for throwaway experiments, Feature for design ownership and implementation coordination, Refactoring for behavior-preserving cleanup, and Opening a PR for Git delivery. Use the relevant principle leaf skills rather than copying them into this repository. Do not modify pstack or require its Cursor-specific tools, Task model slugs, worker files, or control plugins. In other harnesses, the Foundation phase skills are the complete portable workflow.

Foundation's explicit user preferences take precedence where they differ from a generic playbook: first-pass implementation has no comments or new unit tests; integration/user testing precedes cleanup; cleanup adds necessary comments and focused unit tests; substantial UI design requires HTML review before implementation; and final human inspection is not replaced by agent simulation.

## Handoffs and continuity

- Use the existing GitHub issue as the durable workflow record. For substantial GitHub work, load `foundation-project-operations` to establish the canonical issue and verify its linked branch before implementation.
- Keep the phase checklist, approved decisions, links to temporary artifacts, verification evidence, and blockers in that issue. Do not create a second task database or a pile of mandatory documents.
- Apply tiered verification: fast local checks while editing, affected-scope checks after a coherent change, the full PR tier before review, and the browser tier only for material UI/user-journey changes or explicit acceptance criteria. Record which tiers ran and which were skipped or not applicable; the `foundation` skill's `references/verification-tiers.md` defines the tiers, EditorConfig baseline, Lefthook and Commitlint setup, and browser rules.
- When a change alters product behavior, data or API contracts, or architecture boundaries, load `foundation-documentation` and update the owning Markdown, embedded diagrams, and executable contracts in the same change. Judge this from the change itself, not from whether documentation was already edited.
- When preparing or auditing a public GitHub repository page, load `foundation-project-portal` alongside the applicable phase. Use it for repository metadata, README, badges, screenshots, and Social Preview.
- Each phase starts from the prior phase's actual artifact and decision record, not a summary invented from memory.
- A phase is complete only when its output exists and its exit condition is met. A successful command, generated checklist, skill invocation, or agent assertion alone is not evidence that a phase completed.
- Before entering a phase, check the issue's current phase, completed outputs, candidate commit, and blockers. If a phase is already complete for the same approved scope and candidate, do not rerun it. If the scope or candidate changed, determine which prior evidence is stale and rerun only affected phases.
- After a phase meets its exit criteria, first record that phase's actual artifact, candidate revision, evidence, and the next applicable phase as `handoff pending` in the issue. Then, in the same active agent session, invoke that next Skill using the host's native Skill mechanism and pass those concrete handoff details. Record the invocation as started only after it actually occurs. This ordering allows a resumed session to distinguish completed work from an unstarted handoff.
- Pause automatic progression for Owner approval of material decisions or required human inspection; request the specific action and record it as pending without fabricating approval. Record `user testing not run` and prepare the task script when participants are unavailable; continue safe work that does not claim user testing passed. If representative-user testing is an explicit acceptance criterion, keep final acceptance and PR delivery pending until the required evidence exists, even while other safe phases continue. After a required human action is evidenced, resume from the first incomplete phase without rerunning completed work.
- Do not start another writer for the same issue and branch while a phase is active. The issue records ownership and status, but it is not a concurrency lock; if another writer or conflicting candidate is detected, pause and reconcile before making changes.
- A handoff may not loop back to an already completed phase unless new evidence invalidates its output. If a phase cannot progress, record the blocker and next required action, then stop. Do not repeat a no-progress phase invocation.
- Use the host's native Skill invocation when available. Otherwise read the exact phase `SKILL.md` and follow it. If native invocation is unavailable but the exact Skill file is readable, load it and continue in-session, recording direct loading. If it cannot be loaded, report that automatic progression is unavailable, name the next Skill and its required issue/artifact inputs, and stop at the boundary. Never claim an invocation or completion that did not occur.

## Small-project escape hatch

A trivial change is allowed to go straight from request to implementation and focused verification. The purpose of the lifecycle is to reduce rework and improve the product, not to add ceremony. If a phase produces no decision, evidence, or risk reduction, do not run it.
