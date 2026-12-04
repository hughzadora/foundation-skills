# Foundation Skills

The portable, opinionated engineering layer that accompanies the [Foundation starter](https://github.com/hughzadora/foundation).

Foundation Skills applies personal engineering preferences on top of mature upstream tools. It is independent of the starter repository, any runtime framework, and any specific AI harness.

## Skills

| Skill | Purpose |
| --- | --- |
| [`foundation`](skills/foundation/SKILL.md) | Industrial-first engineering preferences, technology selection, UI/UX quality, local-first execution, and delivery discipline. |
| [`brainstorming`](skills/brainstorming/SKILL.md) | Explore unresolved product intent, compare approaches, and get design approval before implementation. |
| [`grilling`](skills/grilling/SKILL.md) | Stress-test a plan or decision with a dependency-aware design tree and round-based interview. |

## Install

Install all three skills into the agents supported by the Skills CLI:

```sh
npx skills add hughzadora/foundation-skills --skill foundation --skill brainstorming --skill grilling
```

Install only the engineering preference layer:

```sh
npx skills add hughzadora/foundation-skills --skill foundation
```

The Skills CLI supports multiple agent clients. Choose the target agents during installation or use its agent-selection options. Review the skill files before installing them into a project or shared environment.

## Relationship to Foundation

- [Foundation](https://github.com/hughzadora/foundation) is the runnable, upstream-generated TanStack Start and Turborepo project template.
- Foundation Skills is the optional personal preference and workflow layer.
- The template works without these skills. The skills also work in existing projects that were not created from the template.

The repositories are separate by design. The starter owns its application scaffold and technical baseline; this repository owns reusable agent behavior and preferences.

## Upstream attribution

- `brainstorming` is adapted from [obra/superpowers](https://github.com/obra/superpowers/tree/main/skills/brainstorming), MIT License, Copyright © 2025 Jesse Vincent. The Rill adaptation is retained with only the Foundation design-document destination adjusted.
- `grilling` is adapted from [mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling), MIT License, Copyright © 2026 Matt Pocock. The Rill adaptation is retained with only the Foundation design-document destination adjusted.

Both skill files retain their upstream license notices. See [LICENSE](LICENSE).
