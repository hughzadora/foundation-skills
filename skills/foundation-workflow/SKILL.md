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

For work to prepare or audit a public GitHub repository page, also load `foundation-project-portal`. It covers repository metadata, README, badges, screenshots, and Social Preview.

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
| 8. Second verification and inspection | `foundation-verification` | Scope-appropriate verification, applicable artifact inspection, independent review when warranted, and remaining limitations |
| 9. Pull request | `foundation-pull-request` | A ready-for-review PR with traceable intent, decisions, artifacts, and evidence |

A phase may be skipped only when its skill's entry criteria do not apply. Record `N/A` and the concrete reason in the existing GitHub issue. Never silently skip a phase or claim a skipped check passed.

## Progress tracking

At the start of every task, create and maintain a harness-native TODO derived from the acceptance criteria, dependencies, and phase gates, including work that has only one obvious next action. When a GitHub repository and Issue exist, associate the TODO with that Issue and keep the Issue handoff summary current. When there is no GitHub repository or Issue, still create the TODO without an external association. Update it as work starts, completes, or becomes blocked. Keep the next action visible, and reconcile the list with actual commits, PRs, and check results at handoff and before delivery.

Agents should progress approved, reversible work without waiting for routine human direction. Continue across phases and parent/sub-issue children when their dependencies and entry criteria are satisfied. Stop only at a real gate: unresolved product decisions, required owner approval, required human inspection or user participation, protected external actions, or missing authorization. Ask only for the specific decision or authorization needed; record the blocker and keep unrelated safe work moving.

Run only the short formatting and lint checks relevant to changed files during implementation, then affected checks during integration. At the final candidate, run required branch checks plus the verification tier selected by native Issue hierarchy, change impact, acceptance criteria, and evidence freshness. Reserve full repository verification for parent integration candidates or justified high-risk independent changes; do not run it automatically for every PR. Run conditional browser or human acceptance checks when applicable. Parent integration issues own combined evidence for their integrated scope; child issues keep focused acceptance evidence and link it to the parent handoff.

Use GitHub parent/sub-issue links for ownership and `blocked-by` only for real execution dependencies; parentage alone does not establish order. Keep a short handoff summary in the parent issue: link completed and remaining child deliverables, identify the current and next item and blockers, and link the latest candidate SHA and verification evidence. Keep detailed acceptance and checks in the owning child. The summary is the temporary fallback only when the current host session does not expose the native TODO operation. Do not copy the full TODO into GitHub or create a second tracker. Issue relationships, commits, PRs, and check results are the evidence; TODO status is not proof of completion. If the harness does not expose its native TODO capability in the current session, report that specific tool limitation, keep using the native TODO when available in that harness, and record the temporary handoff in the existing Issue when one exists. Never claim the limitation means the harness itself lacks TODO support.

- **Versioning:** when the requested delivery includes a version or release decision for a versioned artifact, consult `foundation-versioning` before final verification so the authoritative version and applicable changelog change are part of the verified candidate and can be reviewed with the PR. If no version or release decision is part of the requested delivery, do not add one solely because the artifact has a version source. Create an annotated version tag only after the accepted change is merged and the exact verified commit is known. This is not a required release process for trivial or unversioned changes.

## Poteto / pstack integration

When the host has Poteto Mode/pstack, use its upstream playbooks for the matching work: Prototype for throwaway experiments, Feature for design ownership and implementation coordination, Refactoring for behavior-preserving cleanup, and Opening a PR for Git delivery. Use the relevant principle leaf skills rather than copying them into this repository. Do not modify pstack or require its Cursor-specific tools, Task model slugs, worker files, or control plugins. In other harnesses, the Foundation phase skills are the complete portable workflow.

Foundation's explicit user preferences take precedence where they differ from a generic playbook: first-pass implementation has no comments or new unit tests; integration/user testing precedes cleanup; cleanup adds necessary comments and focused unit tests; substantial UI design requires HTML review before implementation; and final human inspection is not replaced by agent simulation.

## Handoffs and continuity

- Use the existing GitHub issue as the durable workflow record. For substantial GitHub work, load `foundation-project-operations` to establish the canonical issue and verify its linked branch before implementation.
- Keep approved decisions, artifact links, verification evidence, and material blockers in the owning issue. Use the parent handoff summary to link to child evidence without duplicating it.
- Apply the issue hierarchy and change impact rules in `foundation/references/verification-tiers.md`. Select checks for each bounded issue and candidate; do not repeat a completed parent or sibling suite unless relevant scope, candidate evidence, or required checks changed. Parent integration candidates run the combined verification appropriate to the integrated scope; independent work escalates by risk. Record the candidate SHA, checks run or reused, stale evidence, and skipped checks with reasons. Repository-required checks always apply.
- When a change alters product behavior, data or API contracts, or architecture boundaries, load `foundation-documentation` and update the owning Markdown, embedded diagrams, and executable contracts in the same change. Judge this from the change itself, not from whether documentation was already edited.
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

Create a harness-native TODO for every task, including trivial one-pass work; use one concise item when that is all the task needs. Scale the list to the task rather than omitting it.
