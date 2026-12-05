# Rill Framework

An agent project-development framework and design for building and evolving software projects.

Rill Framework routes work through distinct phases, keeps verification proportional to change impact, and preserves accepted decisions and artifacts across handoffs. [Rill Starter](https://github.com/hughzadora/rill-starter) is its dogfooding template: its ongoing development uses the framework, and real project work feeds improvements back into it. Rill Framework also applies to existing projects that are not built from Rill Starter.

Principles, frameworks, and tools used by this repository are listed in the [catalog](docs/catalog.md).

## Skills

### Engineering principles and routing

| Skill | Purpose |
| --- | --- |
| [`engineering`](skills/engineering/SKILL.md) | Rill Framework's engineering principles, upstream-first decisions, quality, and harness independence. |
| [Architecture and dead-code guidance](skills/engineering/references/architecture-and-dead-code.md) | Language-aware dependency-boundary, cycle, and unused-code checks. |
| [Verification tiers and commit hygiene](skills/engineering/references/verification-tiers.md) | Issue-scope verification, fast local and affected checks, parent integration, conditional full PR/browser tiers; EditorConfig, Lefthook, and Commitlint. |
| [`workflow`](skills/workflow/SKILL.md) | Routes lifecycle work, requires harness-native TODOs, and records phase handoffs. |
| [`migration`](skills/migration/SKILL.md) | Inventory and Owner-approved path for migrating an existing project before normal workflow phases. |
| [`versioning`](skills/versioning/SKILL.md) | SemVer, changelog, and immutable tag guidance for versioned artifacts. |
| [`project-operations`](skills/project-operations/SKILL.md) | Terminal-first Issue, branch, commit, PR, and checks workflow without GitHub Projects. |
| [`documentation`](skills/documentation/SKILL.md) | One validated Markdown system with frontmatter, states, index, archive, and supersession. |
| [`project-portal`](skills/project-portal/SKILL.md) | Audit or create the GitHub project portal — metadata, README, badges, screenshots, Social Preview — from verified evidence. |
| [`quick-change`](skills/quick-change/SKILL.md) | One-pass path for trivial, low-risk changes. |

### Product discovery and design

| Skill | Purpose |
| --- | --- |
| [`intent`](skills/intent/SKILL.md) | Distill raw intent into a factual brief, scope, and acceptance criteria. |
| [`brainstorming`](skills/brainstorming/SKILL.md) | Explore unresolved product intent and compare approaches. |
| [`grilling`](skills/grilling/SKILL.md) | Stress-test decisions through a dependency-aware design tree. |
| [`blueprint`](skills/blueprint/SKILL.md) | Produce the Owner-approved, diagram-first product Markdown before prototype and design. |
| [`prototype`](skills/prototype/SKILL.md) | Build disposable prototypes to answer specific uncertainties. |
| [`design`](skills/design/SKILL.md) | Produce reviewable HTML designs and interaction contracts. |

### Implementation and delivery

| Skill | Purpose |
| --- | --- |
| [`implementation`](skills/implementation/SKILL.md) | First working implementation pass, focused on behavior. |
| [`integration-testing`](skills/integration-testing/SKILL.md) | Integration/browser testing and genuine user-test facilitation. |
| [`refactoring`](skills/refactoring/SKILL.md) | Cleanup, simplification, necessary comments, and focused unit tests. |
| [`verification`](skills/verification/SKILL.md) | Second verification, rendered-artifact inspection, and independent review. |
| [`pull-request`](skills/pull-request/SKILL.md) | Ready-for-review PR and Git hygiene. |

Each phase skill owns a different part of the lifecycle. The workflow skill only routes between them and records handoffs; it does not duplicate their instructions.

## Development setup

Requirements: mise. Tool versions are pinned in [`mise.toml`](mise.toml).

```sh
mise install
bun install --frozen-lockfile
```

Bun manages dependencies and the committed `bun.lock` is authoritative.

## Install

Rill Framework is distributed through native Claude Code, Codex, and OMP plugins and their marketplaces. Each plugin installs the complete project-development Skill set from this repository.

### Claude Code

```sh
/plugin marketplace add hughzadora/rill-framework
/plugin install rill-framework@rill-framework
```

### Codex

```sh
codex plugin marketplace add hughzadora/rill-framework --ref main
```

Then open `/plugins` in Codex, select the Rill Framework marketplace, and install the plugin from its listing.

### Oh My Pi (OMP)

In an OMP session, add the GitHub marketplace and install the complete plugin:

```text
/marketplace add hughzadora/rill-framework
/plugin install rill-framework@rill-framework
```

## Relationship to Rill Starter

- [Rill Starter](https://github.com/hughzadora/rill-starter) is the runnable, upstream-generated TanStack Start and Turborepo project template.
- Rill Framework is the agent project-development framework and design that guides work on Rill Starter.
- The two projects dogfood each other: ongoing Rill Starter development uses Rill Framework, while real project development feeds improvements back into the framework.
- The Starter template works without installing Rill Framework. Rill Framework also works in existing projects that were not created from the Starter.

The repositories have distinct roles and improve through shared development evidence. The Starter owns its application scaffold and technical baseline; the Framework owns reusable agent behavior and project-development workflow.

## Upstream attribution

- `brainstorming` is adapted from [obra/superpowers](https://github.com/obra/superpowers/tree/main/skills/brainstorming), MIT License, Copyright © 2025 Jesse Vincent. Its adaptation is retained with only the Rill Framework design-document destination adjusted.
- `grilling` is adapted from [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling), MIT License, Copyright © 2026 Matt Pocock. Its adaptation is retained with only the Rill Framework design-document destination adjusted.

Both skill files retain their upstream license notices. See [LICENSE](LICENSE).
