# Foundation Skills

The portable, opinionated engineering layer that accompanies the [Foundation starter](https://github.com/hughzadora/foundation).

Foundation Skills applies personal engineering preferences through a phase-based development workflow on top of mature upstream tools. It is independent of the starter repository, any runtime framework, and any specific AI harness.

## Skills

### Foundation principles and routing

| Skill | Purpose |
| --- | --- |
| [`foundation`](skills/foundation/SKILL.md) | Personal engineering preferences, upstream-first decisions, quality, and harness independence. |
| [Architecture and dead-code guidance](skills/foundation/references/architecture-and-dead-code.md) | Language-aware dependency-boundary, cycle, and unused-code checks. |
| [Verification tiers and commit hygiene](skills/foundation/references/verification-tiers.md) | Issue-scope verification, fast local and affected checks, parent integration, conditional full PR/browser tiers; EditorConfig, Lefthook, and Commitlint. |
| [`foundation-workflow`](skills/foundation-workflow/SKILL.md) | Lightweight router for the separate lifecycle skills. It does not replace them. |
| [`foundation-migration`](skills/foundation-migration/SKILL.md) | Inventory and Owner-approved path for migrating an existing project before normal workflow phases. |
| [`foundation-versioning`](skills/foundation-versioning/SKILL.md) | SemVer, changelog, and immutable tag guidance for versioned artifacts. |
| [`foundation-project-operations`](skills/foundation-project-operations/SKILL.md) | Terminal-first Issue, branch, commit, PR, and checks workflow without GitHub Projects. |
| [`foundation-documentation`](skills/foundation-documentation/SKILL.md) | One validated Markdown system with frontmatter, states, index, archive, and supersession. |
| [`foundation-project-portal`](skills/foundation-project-portal/SKILL.md) | Audit or create the GitHub project portal — metadata, README, badges, screenshots, Social Preview — from verified evidence. |
| [`foundation-quick-change`](skills/foundation-quick-change/SKILL.md) | One-pass path for trivial, low-risk changes. |

### Product discovery and design

| Skill | Purpose |
| --- | --- |
| [`foundation-intent`](skills/foundation-intent/SKILL.md) | Distill raw intent into a factual brief, scope, and acceptance criteria. |
| [`brainstorming`](skills/brainstorming/SKILL.md) | Explore unresolved product intent and compare approaches. |
| [`grilling`](skills/grilling/SKILL.md) | Stress-test decisions through a dependency-aware design tree. |
| [`foundation-blueprint`](skills/foundation-blueprint/SKILL.md) | Produce the Owner-approved, diagram-first product Markdown before prototype and design. |
| [`foundation-prototype`](skills/foundation-prototype/SKILL.md) | Build disposable prototypes to answer specific uncertainties. |
| [`foundation-design`](skills/foundation-design/SKILL.md) | Produce reviewable HTML designs and interaction contracts. |

### Implementation and delivery

| Skill | Purpose |
| --- | --- |
| [`foundation-implementation`](skills/foundation-implementation/SKILL.md) | First working implementation pass, focused on behavior. |
| [`foundation-integration-testing`](skills/foundation-integration-testing/SKILL.md) | Integration/browser testing and genuine user-test facilitation. |
| [`foundation-refactoring`](skills/foundation-refactoring/SKILL.md) | Cleanup, simplification, necessary comments, and focused unit tests. |
| [`foundation-verification`](skills/foundation-verification/SKILL.md) | Second verification, rendered-artifact inspection, and independent review. |
| [`foundation-pull-request`](skills/foundation-pull-request/SKILL.md) | Ready-for-review PR and Git hygiene. |

Each phase skill owns a different part of the lifecycle. The workflow skill only routes between them and records handoffs; it does not duplicate their instructions.

## Install

Install the complete Foundation workflow into the agents supported by the Skills CLI:

```sh
npx skills add hughzadora/foundation-skills \
  --skill foundation \
  --skill foundation-workflow \
  --skill foundation-migration \
  --skill foundation-versioning \
  --skill foundation-project-operations \
  --skill foundation-documentation \
  --skill foundation-project-portal \
  --skill foundation-intent \
  --skill brainstorming \
  --skill grilling \
  --skill foundation-blueprint \
  --skill foundation-prototype \
  --skill foundation-design \
  --skill foundation-implementation \
  --skill foundation-integration-testing \
  --skill foundation-refactoring \
  --skill foundation-verification \
  --skill foundation-pull-request \
  --skill foundation-quick-change
```

Install only the engineering preference layer:

```sh
npx skills add hughzadora/foundation-skills --skill foundation
```

The Skills CLI supports multiple agent clients. Choose the target agents during installation or use its agent-selection options. Skills are separate files and can be installed individually. The full workflow is optional; existing projects can adopt only the phases they need.

## Relationship to Foundation

- [Foundation](https://github.com/hughzadora/foundation) is the runnable, upstream-generated TanStack Start and Turborepo project template.
- Foundation Skills is the optional personal preference and workflow layer.
- The template works without these skills. The skills also work in existing projects that were not created from the template.

The repositories are separate by design. The starter owns its application scaffold and technical baseline; this repository owns reusable agent behavior and preferences.

## Upstream attribution

- `brainstorming` is adapted from [obra/superpowers](https://github.com/obra/superpowers/tree/main/skills/brainstorming), MIT License, Copyright © 2025 Jesse Vincent. The Rill adaptation is retained with only the Foundation design-document destination adjusted.
- `grilling` is adapted from [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling), MIT License, Copyright © 2026 Matt Pocock. The Rill adaptation is retained with only the Foundation design-document destination adjusted.

Both skill files retain their upstream license notices. See [LICENSE](LICENSE).
