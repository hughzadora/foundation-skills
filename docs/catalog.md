<!-- Generated from catalog.json by scripts/check-catalog.ts; do not edit. -->

# Engineering principles, frameworks, and tools

## Principle

| Name | Purpose | Status | Upstream | Used in |
| --- | --- | --- | --- | --- |
| Upstream-first engineering | Prefer mature upstream frameworks, tools, and native conventions over custom infrastructure. | adopted | [source](https://github.com/hughzadora/foundation-skills) | `skills/foundation/SKILL.md` |

## Framework

| Name | Purpose | Status | Upstream | Used in |
| --- | --- | --- | --- | --- |
| Turborepo | Schedule affected validation tasks across Skill workspace packages. | adopted | [source](https://github.com/vercel/turborepo) | `turbo.json`, `skills/*/package.json` |

## Tool

| Name | Purpose | Status | Upstream | Used in |
| --- | --- | --- | --- | --- |
| Claude Code plugins | Install and distribute the complete Skill set through a native plugin marketplace. | adopted | [source](https://code.claude.com/docs/en/plugins/marketplaces) | `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` |
| Codex plugins | Install and distribute the complete Skill set through a native plugin marketplace. | adopted | [source](https://developers.openai.com/codex/plugins/build) | `.agents/plugins/marketplace.json`, `plugin.json` |
| Oh My Pi marketplace | Distribute the complete Skill set using the Claude marketplace-compatible plugin catalog. | adopted | [source](https://omp.sh/docs/marketplace) | `.claude-plugin/marketplace.json` |
