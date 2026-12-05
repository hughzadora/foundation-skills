---
name: foundation-migration
description: Assess and migrate an existing product onto an approved target architecture. Use before the normal Foundation workflow when replacing or substantially restructuring an existing project.
---

# Existing project migration

Use this skill as the entry point when the request replaces or substantially restructures an existing product. It prepares a verified inventory and an Owner-approved migration boundary, then hands the approved work to `foundation-workflow`. It does not prescribe a parallel lifecycle.

## 1. Establish the current state

Read the existing GitHub issue, repository guidance, current branch and worktree state, and the exact source commit. Identify the product Owner and the migration target. Do not infer target behavior or retirement decisions from the target template.

Inventory the current product before proposing replacement:

- User-visible behavior, workflows, integrations, and known constraints.
- Applications, packages, module boundaries, dependency graph, and cycles.
- The existing architecture-boundary and dead-code checks. For JS/TS, use the applicable `dependency-cruiser` contracts; for Python, use `import-linter` contracts. Record the current boundary/cycle baseline before restructuring; if no tool is configured, document observed boundaries and cycles without adding a tool solely for inventory.
- Dependencies, language/runtime versions, build and test commands, and existing project-specific checks.
- Data stores, schemas, migrations, persistence, backup/restore, and data ownership.
- Assets, content, environment configuration, secrets references, and generated files.
- Independent CI/release/deployment pipelines, hosting, runtime, domains, and operational requirements.
- Existing architecture, security boundaries, external contracts, and known failure/recovery behavior.

Separate observed facts from assumptions and unknowns. Link evidence in the existing GitHub issue; do not create a second workflow tracker.

## 2. Obtain an explicit migration decision

Present the inventory and a concrete disposition table to the Owner. Every product behavior, data set, integration, asset group, pipeline, and runtime constraint in scope must be marked **retain**, **replace**, or **retire**, with unresolved items left as blockers. Record the Owner's actual decision in the issue. Do not treat silence, an issue description, or a target template as approval.

Do not implement destructive replacement, remove data or pipelines, or discard legacy behavior while any material disposition is unresolved. Do not add compatibility layers or preserve a parallel legacy application unless the Owner explicitly approves that choice.

## 3. Protect the exact rollback point

Before destructive migration, confirm the source worktree is clean and record its exact commit. Create a unique annotated rollback tag that points to that commit, for example `rollback/migration-<issue>-<short-sha>`. Never move or overwrite an existing tag. If the name already exists, inspect it and choose a new unique name.

Verify the tag resolves to the exact recorded source commit with `git rev-parse <tag>^{}` and record both values in the issue. Stop before destructive work if the tag cannot be created and verified. A rollback tag is a recovery reference, not approval to delete external data or services.

## 4. Migrate and verify

Before implementing the approved migration, complete the applicable intent, blueprint, prototype, and design phases from `foundation-workflow`. If migration changes user-visible behavior, interaction, or visual design, obtain Owner approval of the reviewable HTML design before implementing those changes. Record in the issue why any of these phases are not applicable. Inventory and disposition work may continue before these design gates; implementation of affected behavior may not.

Implement only the Owner-approved dispositions. Keep project-specific data and service operations within the approved migration scope. Preserve independent pipelines or contracts only when marked retain or replace in the decision record.

Verify the resulting product against the approved behavior and operational requirements. Run applicable existing checks and exercise migration, data, deployment, and recovery paths. Compare the resulting module boundaries and dependency cycles with the pre-migration inventory. Record exact commands, results, tested commit, and remaining gaps in the issue.

## Exit and handoff

The migration phase is complete only when:

- The inventory and explicit disposition decisions are recorded.
- The inventory includes the existing boundary/cycle baseline and its evidence.
- The rollback tag is verified when destructive migration was required.
- The approved replacement is implemented and post-migration checks have evidence.
- The final migration commit and unresolved limitations are recorded in the existing issue.

Before returning to `foundation-workflow`, update the issue with the migration artifact, verified candidate revision, evidence, blockers, and `handoff pending: foundation-workflow`. Then enter `foundation-workflow` in the same active agent session, pass it the issue and actual migration artifacts, and resume the normal lifecycle at the first applicable phase that is not complete and whose entry criteria are satisfied. The router must inspect the recorded state before deciding whether migration needs to run; do not repeat a completed migration whose evidence is still valid. Mark earlier phases `N/A` only with a concrete reason.

If native Skill invocation is unavailable, load the exact next `SKILL.md` and continue its instructions in-session when readable, recording direct loading rather than native invocation. If that file is unavailable, stop and report the Skill and required inputs. Do not claim an automatic handoff that did not occur.
