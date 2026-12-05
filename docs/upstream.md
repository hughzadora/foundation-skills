# Upstream catalog

[`upstream.json`](../upstream.json) separates **adopted** source files from **references**. Adopted entries identify the exact retained file and commit so license notices and later updates can be reviewed. Reference entries identify documentation or tools and why they are used; they do not claim that repository files were copied.

## Adopted skills

### obra/superpowers — brainstorming

- **Source:** [`skills/brainstorming/SKILL.md` at `22f0b463`](https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/brainstorming/SKILL.md); MIT, copyright Jesse Vincent.
- **Benefit:** A mature prompt practice for exploring unresolved product intent before implementation.
- **Used in:** [`skills/brainstorming/SKILL.md`](../skills/brainstorming/SKILL.md).
- **Composition:** Use when material product decisions remain. Rill Framework's intent, blueprint, prototype, and design skills own their separate artifacts and gates.
- **Alternatives not selected:** Rewriting the adopted upstream method would duplicate it; using brainstorming in place of later lifecycle skills would blur ownership.

### mattpocock/skills — grilling

- **Source:** [`skills/productivity/grilling/SKILL.md` at `58af1d77`](https://github.com/mattpocock/skills/blob/58af1d77d729302e277e034758973e42561a63f8/skills/productivity/grilling/SKILL.md); MIT, copyright Matt Pocock.
- **Benefit:** Dependency-aware questions expose assumptions and downstream decisions before implementation.
- **Used in:** [`skills/grilling/SKILL.md`](../skills/grilling/SKILL.md).
- **Composition:** Use when explicitly requested to stress-test a plan or decision. Record accepted decisions in the existing issue/brief; continue the Rill Framework lifecycle through its owning skills.
- **Alternatives not selected:** Duplicating this approach in each phase skill creates repeated prompt content and competing instructions.

Only these two source files are currently recorded as adopted. Orca sources are not adopted and remain candidates for later evaluation.

## References

The **references** catalog records the upstream products, docs, and tools used to design the repository. It does not pin source-file commits and does not claim those docs were copied.

- **Claude Code plugins:** [manifest reference](https://code.claude.com/docs/en/plugins/manifest-reference) and [marketplace guide](https://code.claude.com/docs/en/plugins/create-marketplace). Native root `skills/` discovery lets the complete harness plugin load the canonical Skill files.
- **Codex plugins:** [build and marketplace documentation](https://developers.openai.com/codex/plugins/build). Codex uses a remote Git marketplace and its own catalog metadata.
- **Oh My Pi:** [marketplace documentation](https://omp.sh/docs/marketplace). OMP reads the Claude marketplace catalog format.
- **rumdl:** [`rvben/rumdl`](https://github.com/rvben/rumdl). Markdown lint and formatting for documentation changes and PR checks.
- **typos:** [`crate-ci/typos`](https://github.com/crate-ci/typos). Spell checking for source, documentation, and configuration.
- **Turborepo:** [`vercel/turborepo`](https://github.com/vercel/turborepo). Task orchestration across actual Bun workspace packages when such packages are added.

## Update policy

Renovate's regex manager and `git-refs` datasource watch only the two adopted Git refs recorded in `upstream.json`. Renovate proposes a commit SHA update; it never copies or merges Skill contents. Review the upstream diff, license, and compatibility before accepting an update. Reference catalog entries are reviewed when their integration changes; they do not generate dependency PRs.
