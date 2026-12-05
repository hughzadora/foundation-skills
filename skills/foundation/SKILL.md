---
name: foundation
description: Apply Foundation's opinionated, industrial-first engineering standards on top of mature upstream tools. Use when starting or adapting a software project, evaluating its stack or architecture, shaping UI/UX standards, or delivering substantial engineering work under these preferences.
---

# Foundation

Foundation is an opinionated engineering preference layer, not a framework, generator, runtime dependency, agent harness, or mandate to replace a project's existing stack. Apply these preferences on top of the project's mature upstream foundation.

Read [engineering-standards.md](references/engineering-standards.md) before making material technology or architecture decisions. Load only the sections relevant to the task.

## Start with the existing project

1. Read the repository's `AGENTS.md`, `CLAUDE.md`, project documentation, manifests, lockfiles, task scripts, and CI configuration where present.
2. Establish what already works, what the user wants to achieve, and which decisions are already settled.
3. Preserve explicit project decisions and existing working conventions unless they conflict with the requested outcome or a material correctness, security, or maintenance requirement. Explain consequential conflicts before changing direction.
4. Do not assume a blank repository or install a preferred stack merely because it appears in this skill.

## Poteto-derived engineering principles

Apply the relevant principles throughout the lifecycle, not as a single end-of-task checklist:

- **Experience First:** choose the outcome that best serves the user, not the implementation that is easiest to ship.
- **Exhaust the Design Space:** when a consequential interaction or architecture has no clear precedent, compare a small number of real alternatives before committing.
- **Foundational Thinking:** settle the core data shapes, state ownership, and boundaries before writing logic.
- **Subtract Before You Add:** remove dead weight and unnecessary layers before expanding the system.
- **Sequence Verifiable Units:** make small changes that each end in a known-good state; do not stack unverified work.
- **Test Behavior, Not Implementation:** test through the interfaces users and callers actually observe.
- **Prove It Works:** verify the real built artifact and user journey, not a self-report or a successful compile alone.
- **Encode Lessons in Structure:** use types, lint, tests, and native tooling for repeatable rules instead of repeating prompt instructions.
- **Guard the Context Window:** load only the current phase's skill and delegate deterministic bulk work.
- **Never Block on the Human:** resolve reversible engineering choices independently; reserve owner input for product decisions and protected actions.

When the host provides Poteto/pstack principle skills, use the relevant upstream skill rather than copying or forking its implementation. Foundation's phase workflow remains the source of the user's lifecycle preferences and must not require a particular harness.

## Engineering preferences

- **Industrial first.** Prefer mature, maintained upstream tools, official scaffolds, documented APIs, established terminology, and conventional structures. Before implementing unfamiliar functionality, compare suitable open-source projects for maintenance, license, compatibility, security advisories, dependencies, and known issues.
- **No hand-rolled glue.** Do not invent project generators, frameworks, wrappers, adapters, validators, compatibility layers, or duplicated platform systems when a supported upstream capability already meets the need. Avoid patch-and-pray fixes, hardcoded environment values, fake success, silent fallbacks, and test-only behavior in production code.
- **Opinionated, not dogmatic.** Use the preferred stack in the reference for suitable new web projects. Select only the capabilities the product actually needs. For existing projects, adapt to the working stack unless migration has a demonstrated benefit.
- **Product quality matters.** Treat UI/UX as a product requirement. Use a coherent component system, interaction conventions, semantic design tokens, responsive layouts, keyboard accessibility, visible focus, reduced-motion support, and complete loading/error/recovery states. Shared components and accessibility standards should be consistent while each product retains its own brand and visual identity.
- **Correctness before appearance.** Use strict types, validate external inputs at boundaries, model domain states explicitly, make state-changing operations idempotent, isolate concurrent writers, and test observable behavior. Never weaken checks or assertions to make a change pass.
- **Low-capability-model resilience.** Decompose work into small, bounded, verifiable units with explicit outcomes. Prefer deterministic tools, repository scripts, compiler checks, and tests over long prompt-only procedures. Detect repeated no-progress loops early, stop, diagnose the cause, and change approach instead of consuming hours without delivery.
- **Local terminal first.** Use model reasoning for exploration, framing, design, diagnosis, and semantic review. Delegate deterministic work such as search, formatting, lint, type checking, tests, builds, browser automation, and artifact inspection to local tools. CI is a fallback for unavailable local environments, hosted-only credentials, OS matrices, or authoritative remote checks.
- **Tiered verification.** Select the cheapest checks that cover the actual issue hierarchy, acceptance, impact, evidence freshness, and required branch rules. Reserve combined full-suite verification for parent integration candidates and independent changes whose risk warrants it. Tiering never weakens a required check or lets a skipped check read as passing. See [verification tiers](references/verification-tiers.md).
- **Git hygiene.** Use one writer per branch/worktree. Create task branches only when useful, inspect staged changes, commit coherent units, preserve unrelated work, and clean up task-owned merged branches and worktrees. Never force-push, force-clean, or discard unknown work.
- **Harness independence.** Use standard Agent Skills and documented, host-native capabilities. Do not hardcode a particular model provider, proprietary harness API, MCP server, plugin, hook, or client. Use native structured questions and approval controls when available; otherwise ask one essential question directly. Do not turn every idea into a questionnaire.

## Workflow architecture

Do not use this skill as a substitute for a development process. For substantial work, use `foundation-workflow` as a lightweight phase router, then load the separate skill for the current phase. Each phase skill owns its own method, inputs, outputs, and exit criteria. Load one phase at a time and record handoffs in the existing GitHub issue.

The stages are intent distillation, brainstorming when needed, a diagram-first product blueprint, rapid prototype, HTML-backed design, first implementation, integration and genuine user testing, cleanup and unit tests, second verification and manual inspection, and pull request. Small, obvious changes use `foundation-quick-change` instead.

`brainstorming` and `grilling` remain distinct upstream-derived thinking skills. They are not substitutes for blueprint, prototype, design, implementation, testing, refactoring, verification, or delivery.

## Skill boundaries

- `foundation` defines engineering preferences and product-quality principles.
- `foundation-workflow` classifies work and routes substantial changes through the phase skills. It contains no duplicate phase instructions.
- `foundation-intent`, `brainstorming`, and `grilling` handle intent clarification and product decisions.
- `foundation-blueprint` produces the Owner-approved, diagram-first product Markdown that frames later design.
- `foundation-prototype` explores uncertain approaches with disposable artifacts.
- `foundation-design` creates the reviewable HTML design and interaction contract.
- `foundation-implementation` delivers the first working production pass.
- `foundation-integration-testing` verifies integration behavior and records actual user-test status.
- `foundation-refactoring` simplifies code and adds necessary comments and focused unit tests.
- `foundation-verification` performs the second full verification and inspection.
- `foundation-pull-request` prepares the final GitHub delivery.
- `foundation-versioning` prepares SemVer, changelog, and immutable tags for versioned artifacts.
- `foundation-project-operations` runs the terminal-first GitHub Issue, branch, commit, PR, and check workflow.
- `foundation-documentation` maintains the validated Markdown documentation lifecycle, index, archive, and supersession.
- `foundation-project-portal` audits and builds the public GitHub portal — metadata, README, badges, screenshots, Social Preview — from verified evidence.
- `foundation-quick-change` bypasses unnecessary ceremony for small work.

## References

- [Architecture and dead-code governance](references/architecture-and-dead-code.md) — language-aware dependency-boundary, cycle, and unused-code checks.
- [Verification tiers and commit hygiene](references/verification-tiers.md) — fast local, affected-scope, full PR, and conditional browser tiers, plus EditorConfig, Lefthook, and Commitlint.
- [Engineering standards](references/engineering-standards.md) — preferred web stack, UI/UX principles, Cloudflare options, delivery, local execution, and acceptance criteria.
- [Foundation starter](https://github.com/hughzadora/foundation) — optional upstream-generated TanStack Start and Turborepo project template.
