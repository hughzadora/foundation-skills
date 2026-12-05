# Solo-agent workflow and distribution redesign

## Intent

Optimize Rill Framework and Rill Starter for one person delegating end-to-end delivery to an autonomous agent. The user supplies intent and necessary authorization; the agent carries approved work through implementation and delivery without repeatedly spending the feature budget on heavyweight checks or losing approved work at phase boundaries.

## Goals

- Schedule formatting, lint, affected checks, full CI, and conditional browser or human checks at the phase where they provide useful evidence.
- Preserve completed phase artifacts and decisions. A later phase may supersede an earlier artifact only with an explicit reason, recorded decision, and refreshed dependent evidence.
- Let agents continue approved, reversible work across phases and related issues without waiting for routine user direction. Pause only at genuine product, human-evidence, authorization, or protected-action gates.
- Distribute Skills only through harness-native plugins and their marketplaces for Claude Code, Codex, and OMP. Each plugin provides the complete Skill set. Keep the repository in a standard layout that third-party tools may discover, but do not offer, document, validate, or support per-Skill installation.
- Make Rill Framework a Turborepo repository with a workspace boundary for each Skill, while distributing only complete harness-native plugins.
- Make project principles, frameworks, and tools discoverable through a structured source catalog and generated documentation index.
- Track directly reused upstream Skill and configuration files with precise source revisions, license, use sites, and reviewable update proposals.
- Redesign the Rill Starter README using the ponytail README's layout and visual rhythm while retaining Rill Starter's own section order, content, and verified assets.

## Non-goals

- Add a workflow service, a second task database, an application runtime dependency, or a custom project generator.
- Reproduce ponytail branding, claims, badges, screenshots, community links, or copy as Rill Starter facts.
- Offer or support individual Skill installation. Users may independently copy a `SKILL.md` or use third-party tools; this project makes no promise or provision for those actions. This explicitly removes the old README's individual install examples and supersedes the matching per-Skill Skills CLI installation clause in #2; only full harness-plugin/marketplace instructions remain supported.
- Add independent npm publication for every Skill or move Skills out of paths required by current plugin hosts.
- Claim that local routing/state checks prove automatic Skill invocation by a host runtime.
- Create release tags, merge protected branches, or deploy as part of implementation.

## Constraints and observed state

- Rill Starter already provides `verify:fast`, `verify:affected`, `verify`, and conditional `test:e2e`; the workflow should select these existing checks by phase, issue relationships, change impact, and required branch checks.
- Rill Framework currently stores Skills at `skills/<name>/SKILL.md`, has root Bun workspace/Turbo configuration, one repository-level plugin setup for several hosts, and an `upstream.json` catalog plus Renovate tracking for two adopted Skill sources.
- Claude Code, Codex, and OMP plugins rely on compatible root `skills/` discovery conventions. OMP only discovers the immediate `skills/<name>/SKILL.md` layout. Moving Skills into `packages/` risks breaking discovery. A per-Skill workspace package can instead add a `package.json` inside each existing `skills/<name>/` directory and include `skills/*` as root workspaces. Third-party CLI discovery is outside this project's supported distribution and is not validated.
- Skills issue #2 has implementation history but lacks independently verifiable same-session host invocation, human-gate pause, and resume evidence. Prior model-evaluation output is not sufficient as retained trace evidence. Its acceptance also includes migration inventory/Owner disposition, verified rollback before destructive migration, normal-phase handoff, issue-backed resume state, and README distribution instructions; preserve these requirements except the superseded per-Skill CLI install clause.
- Rill Starter issue #10 has open PR #21 with verification against its previous README scope. Reworking its layout invalidates the previous heading, screenshot, and layout evidence and requires fresh review.
- Rill Starter issue #4 has versioning implementation evidence; the annotated `v0.1.0` tag is a separate post-merge action and is not authorized by this design.
- Rill Framework has user-owned uncommitted changes to README distribution guidance, autonomous phase progression, phase-scoped verification, plugin/manifests, workspace/Turbo setup, upstream catalog, Renovate rules, documentation, and eval fixtures. Treat the full working tree at design approval as protected input; do not overwrite or silently absorb it. First inventory and classify every modified and untracked path, then record the explicit delivery set before committing or restructuring. Exclude unrelated shell/editor configuration from project delivery.
- The ponytail repository declares MIT. This design uses its visual organization as reference and does not copy its branding or project-specific content. Any copied code or text must retain applicable attribution and license notices.

## Approaches considered

1. **Keep a single root-only package.** Minimal change, but Turbo cannot scope checks to individual Skills and the repository remains a coarse task unit.
2. **Move Skills into `packages/` and adapt each host.** Clear package separation, but it conflicts with OMP's fixed discovery layout and adds host-specific path/manifest risk.
3. **Keep `skills/<name>/` as each Skill's workspace package.** Add a small `package.json` per Skill and include `skills/*` in Bun workspaces. This gives Turbo package boundaries while preserving one canonical Skill tree for the supported plugin consumers. **Selected.**

## Decisions

### Workflow and verification

- At the start of every task, the agent must create and maintain a harness-native TODO derived from the approved acceptance criteria and dependencies. When the task has a GitHub repository and Issue, associate the TODO with that Issue and keep the Issue handoff summary current. When no GitHub repository/Issue exists, still create and maintain the harness-native TODO without an external association. TODO status tracks work but is not completion evidence. Claude Code provides native TODO support. If the current agent tool surface does not expose the TODO operation, report that session-specific tool limitation and use the existing Issue as a temporary handoff record; do not claim a native TODO was created or that Claude Code lacks TODO support.
- Intent, approved design, and phase artifacts are durable records. Use the existing GitHub issue and repository artifacts; do not create another state store.
- Implementation phases run only relevant formatter and lint checks on changed files, plus the focused behavioral checks needed to protect the changed boundary.
- Integration uses affected checks for the relevant workspace and callers; parent integration scope combines the evidence required for the integrated candidate.
- PR/final candidate verification runs required branch checks plus the verification tier selected by native Issue hierarchy, impact, acceptance criteria, and evidence freshness. Full repository verification is reserved for parent integration candidates or justified high-risk independent work; it does not run automatically for every PR. This supersedes the previously modified verification-tier wording that mandated complete repository verification for each PR. Browser checks run for material UI/user-journey changes or explicit acceptance; human and representative-user evidence stays a genuine human gate.
- Later work must not silently rewrite accepted earlier artifacts. If implementation or evidence requires a change, record the superseding decision, impacted artifacts, and checks made stale before replacing them.
- Agents continue approved reversible work across eligible phases and child issues. They stop for unresolved material product choices, required owner/human evidence, missing authorization, or protected external actions.

### Skills packages and distribution

- Keep each `SKILL.md` in `skills/<name>/` and make that directory a Bun workspace package. Do not relocate content into `packages/`.
- Give each workspace package a minimal, executable lint/validation task and map Turbo tasks so `--affected` demonstrably selects changed Skill packages and relevant dependents. The task graph must preserve the root repository checks required for catalogs and plugin manifests without turning every Skill change into an unconditional full-repository suite.
- Keep one canonical set of Skill files and a repository-level plugin available to Claude Code, Codex, and OMP. Each harness-native plugin and its marketplace installs the complete Skill set.
- Generate or validate host manifests from one declared source of truth where formats permit; do not copy or independently maintain Skill content per host.
- Verify each supported host's actual plugin discovery and installation behavior with native validators or no-model checks. Do not assume manifest features are interchangeable across hosts. Do not document or test third-party per-Skill installation.

### Catalogs and upstream tracking

- Maintain a structured catalog for principles, frameworks, and tools with at least name, type, purpose, canonical upstream URL, adoption/use status, and local use sites where applicable. Generate a human-readable Markdown index and validate links/required fields.
- Extend `upstream.json` adopted-source entries to include directly reused configuration/manifest/workflow files, precise revision, license, and consuming path. Keep documentation references as a distinct non-pinned reference catalog. Renovate may propose source-ref updates but must not automatically copy or merge upstream contents.

### Skills issue acceptance

- Map every existing #2 criterion into a deterministic implementation item or a separate runtime-evidence follow-up before changing the Issue acceptance. The deterministic item retains migration inventory/routing, Owner retention decisions, verified pre-migration rollback-tag requirement, migration handoff to normal phases, issue-backed state transitions, two phase handoffs, human-gate conditions, duplicate-writer/no-progress safeguards, and safe resume. Existing README plugin and marketplace installation instructions stay with the implementation item; do not add per-Skill CLI installation guidance.
- Keep #2 open until all retained deterministic acceptance and real-host runtime evidence pass. Track both sets of criteria in #2 and the single parent #20; do not create a separate runtime-evidence Issue. Any later proposal to split this ownership requires a recorded owner decision first. The old requirement for a bounded E2E is superseded only as to using model-generated expected prose or unretained grader output as evidence; actual retained host invocation, gate pause, and resume evidence remains required.
- Before promising a runtime-evidence test, determine whether the target host can emit a retained, machine-readable tool-invocation trace without a model call. If proof requires a model-backed run, obtain explicit cost authorization first, cap the run, retain traces, and distinguish agent runs from grader votes. No additional paid evaluation is implicitly authorized here.

### Rill Starter README

- Re-scope Rill Starter #10 and its open PR #21 to the ponytail-inspired layout and visual rhythm, preserving Rill Starter's own section order, claims, wording, links, and real assets (currently no README screenshots or illustrative images are present).
- Reuse only real status indicators and content. Keep the existing replacement/placeholder policy for template consumers. Do not add fabricated screenshots, benchmarks, badges, sponsors, or community claims.
- Re-run GitHub rendering and link checks at representative desktop and mobile widths against the final pinned candidate. Treat previous layout/render evidence as stale after the redesign.

### GitHub tracking and delivery

- Use Rill Framework #20 as the single coordinating Issue and retain the existing #2, Rill Starter #10, and Rill Starter #4 as its native sub-issues. Keep the runtime trace criterion in the parent checklist instead of opening another Issue. Do not create additional child workstreams unless the user later approves a real execution dependency.
- Keep Rill Starter #10 as its own portal issue and #4 as its own versioning issue. Record that the version tag remains a post-merge, explicitly authorized action.
- Preserve the existing uncommitted Skills changes as a distinct, reviewable delivery before structural refactoring; do not overwrite or silently absorb unrelated user work.

## Builder calls

- The user selected: re-scope #10 rather than merge old PR #21 first; one Skill per workspace package; harness-native plugins and marketplaces as the only supported distribution, with every plugin installing the full Skill set; keep deterministic and runtime-host acceptance together under #2/#20; ponytail layout and visual rhythm only; structured generated catalogs; and upstream tracking for directly reused configuration. Rill Framework #20 already exists as the single parent.
- Implementation call: represent each Skill as a workspace package in its existing `skills/<name>/` directory. This preserves host discovery while meeting package-level Turbo scheduling.
- Implementation call: use the existing verification scripts and issue hierarchy instead of introducing a new CI service or per-phase full-suite runs.
- Implementation call: first inventory every modified and untracked path. Preserve all user work, and only create commits from an explicitly classified, reviewed set of project files.
- Implementation call: third-party discovery of individual Skill files is outside supported distribution and is not an acceptance check. Verify the extended `upstream.json` format is still matched correctly by Renovate.

## Brand and repository rename decision — 2026-12-06

The Owner approved renaming both repositories and their technical identifiers under the Rill brand to make their distinct roles clear:

- **Rill Framework**: repository slug `rill-framework`; the agent project-development framework and design, distributed as a complete native plugin/marketplace named `rill-framework`.
- **Rill Starter**: repository slug `rill-starter`; the web template driven by the Skills framework, with its root package and generated application identity renamed to `rill-starter` / Rill Starter.
- Rename all `foundation-*` Skill IDs and directories to their capability short names (`foundation-workflow` → `workflow`, `foundation-project-portal` → `project-portal`, and so on). Rename the existing `foundation` principles Skill to `engineering`. Keep `brainstorming` and `grilling` as-is. The resulting 19 IDs are `engineering`, `workflow`, `intent`, `blueprint`, `prototype`, `design`, `implementation`, `integration-testing`, `refactoring`, `verification`, `pull-request`, `quick-change`, `migration`, `versioning`, `project-operations`, `project-portal`, `documentation`, `brainstorming`, and `grilling`.
- Rename Skill workspace packages to `@rill-framework/<short-name>`. Use the Rill Framework name for plugin/marketplace identities and update catalog/upstream paths, manifests, docs, links, and evaluation fixtures.
- Do not publish legacy Skill-ID or plugin-name aliases. GitHub's old repository URL redirects are relied upon after the explicit repository rename; cross-repository links must be updated to the new URLs.
- State the reciprocal dogfooding relationship: the ongoing Rill Starter development uses Rill Framework; Rill Framework uses real Starter development feedback to improve. Consumers can use Rill Starter without installing Rill Framework.
- Migrate both repositories locally as one coordinated candidate and verify them before requesting review. Keep commits separated by repository and concern. Only after candidate review, coordinate the GitHub repository renames, update the published links, and publish the branches. Do not push, rename repositories, merge PR #21, or create tags before explicit authorization for those outward-facing actions.

## Open implementation detail

A read-only compatibility check must confirm the exact manifest schemas and validation commands for each plugin host before choosing how to generate shared manifest data. The implementation must retain host-native output schemas where necessary.
