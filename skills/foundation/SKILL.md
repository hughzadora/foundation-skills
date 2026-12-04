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

## Engineering preferences

- **Industrial first.** Prefer mature, maintained upstream tools, official scaffolds, documented APIs, established terminology, and conventional structures. Before implementing unfamiliar functionality, compare suitable open-source projects for maintenance, license, compatibility, security advisories, dependencies, and known issues.
- **No hand-rolled glue.** Do not invent project generators, frameworks, wrappers, adapters, validators, compatibility layers, or duplicated platform systems when a supported upstream capability already meets the need. Avoid patch-and-pray fixes, hardcoded environment values, fake success, silent fallbacks, and test-only behavior in production code.
- **Opinionated, not dogmatic.** Use the preferred stack in the reference for suitable new web projects. Select only the capabilities the product actually needs. For existing projects, adapt to the working stack unless migration has a demonstrated benefit.
- **Product quality matters.** Treat UI/UX as a product requirement. Use a coherent component system, interaction conventions, semantic design tokens, responsive layouts, keyboard accessibility, visible focus, reduced-motion support, and complete loading/error/recovery states. Shared components and accessibility standards should be consistent while each product retains its own brand and visual identity.
- **Correctness before appearance.** Use strict types, validate external inputs at boundaries, model domain states explicitly, make state-changing operations idempotent, isolate concurrent writers, and test observable behavior. Never weaken checks or assertions to make a change pass.
- **Low-capability-model resilience.** Decompose work into small, bounded, verifiable units with explicit outcomes. Prefer deterministic tools, repository scripts, compiler checks, and tests over long prompt-only procedures. Detect repeated no-progress loops early, stop, diagnose the cause, and change approach instead of consuming hours without delivery.
- **Local terminal first.** Use model reasoning for exploration, framing, design, diagnosis, and semantic review. Delegate deterministic work such as search, formatting, lint, type checking, tests, builds, browser automation, and artifact inspection to local tools. CI is a fallback for unavailable local environments, hosted-only credentials, OS matrices, or authoritative remote checks.
- **Git hygiene.** Use one writer per branch/worktree. Create task branches only when useful, inspect staged changes, commit coherent units, preserve unrelated work, and clean up task-owned merged branches and worktrees. Never force-push, force-clean, or discard unknown work.
- **Harness independence.** Use standard Agent Skills and documented, host-native capabilities. Do not hardcode a particular model provider, proprietary harness API, MCP server, plugin, hook, or client. Use native structured questions and approval controls when available; otherwise ask one essential question directly. Do not turn every idea into a questionnaire.

## Working method

1. **Frame the outcome.** Clarify the user goal, observable acceptance, constraints, non-goals, and current project state. Resolve factual questions from files, tools, official documentation, and reproducible experiments rather than asking the user to investigate.
2. **Explore only when needed.** If a material product or architecture decision remains unresolved, use the `brainstorming` skill when installed. Use `grilling` only when the user explicitly asks to stress-test an idea or decision. Do not force either skill onto routine or already-decided work.
3. **Prototype the uncertainty.** For meaningful UI decisions, create a small runnable or self-contained HTML prototype that exposes layout, hierarchy, interaction, and responsive states. For non-visual work, use a focused executable spike or concrete input/output examples. Keep throwaway prototypes clearly separate from production implementation.
4. **Implement a small working slice.** Use the project's declared package manager, framework, scripts, and upstream patterns. Keep the first pass focused on behavior. Avoid routine comments and premature unit-test scaffolding, while running existing regression tests. Add a regression test immediately when needed to reproduce a defect or constrain a risky change.
5. **Exercise real behavior.** Run integration checks and the actual user journey. Seek real user feedback for meaningful user-facing changes where practical; distinguish human testing from agent-only browser checks.
6. **Harden and simplify.** Remove prototype residue, duplicated logic, and unnecessary layers. Improve names and boundaries. Add focused unit tests for new logic and edge cases, and comments only for non-obvious rationale or invariants.
7. **Verify and review.** Re-run relevant regression, unit, integration, type, lint, build, browser, accessibility, and security checks. Inspect the final diff and use a genuinely independent fresh reviewer for consequential work when available. Do not claim a review or test that did not occur.
8. **Deliver through GitHub.** Keep task intent, acceptance, decisions, blockers, and evidence in the relevant issue or PR so local and remote agents can continue without the user moving prompts between tools.

## Skill boundaries

- `brainstorming` handles unresolved design intent, options, and approval before implementation.
- `grilling` stress-tests a user-supplied plan or decision through a dependency-aware design tree and round-based interview.
- This `foundation` skill governs the broader engineering preferences and delivery approach. It does not replace either skill's detailed process.

## References

- [Engineering standards](references/engineering-standards.md) — preferred web stack, UI/UX principles, Cloudflare options, delivery, local execution, and acceptance criteria.
- [Foundation starter](https://github.com/hughzadora/foundation) — optional upstream-generated TanStack Start and Turborepo project template.
