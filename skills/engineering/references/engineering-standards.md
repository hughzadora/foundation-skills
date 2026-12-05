# Engineering standards

## Product definition

Rill Framework is an agent project-development framework and design built on established upstream software. It is deliberately not a runtime dependency, package distribution service, central project controller, or automatic updater. The companion Rill Starter repository is a standalone web project template; installing this framework is optional.

Rill Starter targets full-stack web applications. Non-web projects use their own appropriate native tooling without inheriting irrelevant application dependencies. A generated project owns its implementation, data, configuration, deployments, and future upgrades. It must work independently of the template repository and any particular agent client. Apply these standards to Rill Framework and to projects where the framework is used.

The goal is fast delivery of useful, accessible, maintainable software under a limited time and compute budget. Prefer a small finished product to an extensive foundation or demonstration that never reaches a real working state. High engineering quality means demonstrable correctness, security, reliability, maintainability, extensibility, and migration safety; it is not a claim conferred by a template or a model.

## Selected technology stack

Use the following preferred choices for the web starter. Resolve exact compatible versions at implementation, pin them in normal manifests and the lockfile, and qualify the actual combination before declaring it ready. Prefer supported releases over blindly taking the newest version. Do not install unused capabilities in a new project.

| Area                         | Preferred upstream                   | Adoption                                                                                        |
| ---------------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Monorepo                     | Turborepo + Bun workspaces           | Default repository layout and native task graph                                                 |
| Language                     | TypeScript                           | Strict type checking; domain types derived from their authoritative schemas where appropriate   |
| Toolchain manager            | mise                                 | Pin project developer tools in the committed `mise.toml`                                         |
| Package manager              | Bun                                  | One lockfile; frozen installation in CI                                                         |
| Frontend                     | React + Vite 8                       | Default web build and runtime targets supported by the selected framework                       |
| Full-stack framework         | TanStack Start, Router, Query        | Native routing, server functions and server-state management where needed                       |
| UI primitives and components | shadcn/ui with Base UI               | Shared component foundation and accessible interaction primitives                               |
| Styling and motion           | Tailwind CSS v4 + Motion             | Theme tokens; purposeful motion, used where it adds value                                       |
| HTTP API                     | Hono + Zod                           | Add when the product needs explicit HTTP endpoints; no competing router or validation layer     |
| Persistence                  | Drizzle ORM                          | Add when durable relational data is needed; use reviewed migrations                             |
| Authentication               | Better Auth                          | Add when accounts or sessions are needed; owns identity and sessions                             |
| Auth data validation         | Zod                                  | Validate auth inputs and claims; authorization remains explicit application logic               |
| Lint                         | Oxc (Oxlint)                         | Native project-wide lint configuration                                                          |
| Formatting                   | Oxc (Oxfmt)                          | One canonical formatter                                                                         |
| Type checking                | Oxc (tsrs), subject to qualification | Preferred evaluation target; retain supported TypeScript checking until equivalence is verified |
| Unit and integration tests   | Vitest                               | Real behavior, isolated fixtures and focused regression tests                                   |
| Browser end-to-end tests     | Playwright                           | Actual user journeys and browser verification                                                   |
| Engineering philosophy       | Poteto principles                    | Small, verifiable work units; experience first; subtract before adding; prove the real artifact |
| SDD                          | GitHub Spec Kit                      | Native and optional for material feature complexity                                             |
| Collaboration and CI         | GitHub Issues, PRs, Actions          | One engineering coordination surface; deterministic CI                                          |
| AI services                  | Magpie                               | External host-managed model, provider, client, MCP and Skills configuration                     |

Bun is the preferred package manager and local tool runner, not a reason to override a framework's supported build or production runtime. Cloudflare Workers use their own runtime. Use the native integrations and supported compatibility settings rather than creating a bridge.

### Upstream starting point

Use an official Turborepo starter or the maintained shadcn/ui TanStack Start monorepo scaffold. Inspect their current generated output before choosing one. The shadcn/ui monorepo CLI can create a TanStack Start app and shared UI workspace with Turborepo. Prefer that direct path if qualification confirms it meets the stack; otherwise use the official create-turbo baseline and native framework installation instructions. No custom generator.

Follow the generated, conventional structure. Deployable applications belong in `apps/`; genuinely shared packages belong in `packages/`. Use upstream names and scripts. Keep one application until another is needed. Add shared packages only when they have a real consumer. Keep Turbo task inputs, outputs, dependencies, and caching explicit; never cache a deployment or other externally state-changing task as though it were a deterministic build. Do not require paid remote caching.

Prefer a single supported framework boundary: TanStack Start owns application routing and server functions; Hono owns explicit API routes when required. Keep shared business logic in ordinary domain modules. Do not duplicate API behavior across both interfaces merely for architectural symmetry. Introduce no extra server, empty package, compatibility layer, or service without a demonstrated requirement.

### Version and compatibility policy

Vite 8 and Tailwind CSS v4 are preferred major versions, not permission to ignore peer dependencies or runtime compatibility. Qualify React, TanStack, UI, Cloudflare and build-tool versions together using the actual app and a frozen lockfile. Use documented upstream APIs and a small reproducible setup.

Evaluate the currently supported `tsrs` compiler behavior, diagnostics, strict-mode settings, project references, and framework-generated types against the authoritative supported TypeScript checker. Until it passes project-specific compatibility and regression tests, use the supported TypeScript checker as the required gate. Do not retain duplicate checkers indefinitely or weaken type checking.

## UI/UX and design system

All web projects start from the same component and interaction foundation, not an identical brand.

- Use shadcn/ui and Base UI primitives through their documented component APIs. Keep shared components in the native UI workspace, use semantic design tokens for color, typography, spacing, radius, and states, and avoid scattered hardcoded visual values. Product-specific branding, layout, voice, content, and visual identity remain free to evolve.
- Design around real user tasks, information hierarchy, familiar interaction patterns, responsive layouts, clear labels, visible focus and accessible semantics. Use accessible primitives instead of rebuilding dialogs, menus, forms, and complex input behavior from scratch.
- Aim for WCAG 2.2 AA on applicable user interfaces. Verify keyboard operation, focus management, accessible names, contrast, touch targets, zoom, and reduced-motion preferences. Automated accessibility checks assist, but do not establish complete conformance.
- Include loading, empty, success, validation, error, disabled, retry, destructive confirmation, and recovery states wherever relevant. Do not replace honest status with attractive placeholder data. Use Motion only to communicate useful transitions and feedback; respect reduced motion.
- Review the actual rendered product on representative desktop and mobile viewports. Test its main workflows with Playwright. Review design quality separately from functional correctness; both matter. For important design decisions, compare concrete alternatives or prototypes before locking in a visual direction.

## Cloudflare deployment defaults

For suitable web applications and small web tools, prefer the native Cloudflare stack. Use the maintained Cloudflare Vite integration and Wrangler where the framework supports them. Start with the minimum required capabilities; the following are not mandatory dependencies.

| Requirement                            | Preferred capability                         |
| -------------------------------------- | -------------------------------------------- |
| Hosting and server execution           | Workers, with static assets when appropriate |
| Relational persistence                 | D1 + Drizzle                                 |
| Cache and suitable key-value workloads | KV                                           |
| Background work                        | Queues                                       |
| Object storage                         | R2                                           |
| Transactional email or inbound routing | Cloudflare Email Service                     |

Choose storage according to its consistency and transaction semantics. Never use an eventually consistent cache as authoritative state for correctness-sensitive data. Use documented binding types, local development fixtures, schema migrations, explicit failure handling, and native deployment configuration. Do not build a custom cloud abstraction simply to make every service look alike; keep application domain logic portable by isolating actual IO.

Verify current quotas, limits, runtime compatibility, security and pricing before enabling services. Use safe development recipients or fixtures for email. Do not initiate paid upgrades, resource creation, real email delivery, DNS changes, or deployment without the required authorization.

## Phase-based delivery and local execution

Substantial product work follows the separate phase skills in `workflow`. Do not collapse discovery, prototyping, design, implementation, integration testing, cleanup, final verification, and PR delivery into one generic prompt or one implementation pass. Each phase skill defines its own input, output, scope, and exit criteria. Small, obvious changes use the direct `quick-change` path.

Rill Framework's phase skills implement the user's preferred sequence while applying Poteto's engineering principles: experience first, throwaway prototypes for decisions, small verifiable units, subtraction before addition, clear data shapes, independent review, and proof against the real artifact. Use native host capabilities where available; do not require a specific harness, plugin, model provider, or proprietary API.

Agents should spend reasoning on exploration, diagnosis, design, and review, while the local terminal performs deterministic work. Run repository-native generators, type checks, lint, tests, builds, browser automation, and artifact inspection locally first. Use GitHub Actions as a fallback for unavailable local environments, secrets, hosted-runner-specific checks, required OS matrices, or final remote status—not as the default development loop or a substitute for local verification. Keep output concise and evidence-based.

### Code exploration tools

Use each tool for the job it is designed to do:

- `fd` or native file listing discovers paths.
- `rg` searches literal text, comments, strings, and configuration.
- `ast-grep outline` (CLI 0.51 or later) maps local syntax structure, imports, exports, declarations, direct members, and source locations before large source reads.
- `ast-grep run/scan` performs syntax-aware matching and mechanical codemods. Preview rewrites without `--update-all`, inspect the diff, then apply and verify.

Ast-grep is an optional local developer tool, not a project runtime dependency or MCP service. Its outline does not resolve cross-file references, infer types, follow re-export chains, or construct call graphs. Use compiler, LSP, and focused search tools for semantic questions. If ast-grep is not installed, do not silently install it; use the existing search tools.

## Quality and acceptance

A working starter must demonstrate its claims before being used as the default foundation.

- A fresh checkout can install using the declared pinned toolchain and frozen lockfile, run development mode, build, lint, format-check, type-check, and test using the documented native commands. Turborepo coordinates tasks; no custom verification engine or AI-dependent CI gate.
- The built application serves a real usable vertical slice, with accessible responsive UI and meaningful loading/error states. Vitest covers relevant behavior and edge cases; Playwright exercises the real browser journey, including a relevant failure/recovery path. Optional authentication, persistence, or cloud capabilities are verified only when actually included; never claim unimplemented features.
- Dependencies, licenses, secrets, authorization, external input validation, error handling, migrations and recovery receive risk-proportionate checks. Apply deterministic security checks and independent review where appropriate. No fake success, weakened assertions, silent failure, or untested production fallbacks.
- A new consumer can start from the template, rename/configure its project, and run the same supported checks without requiring the template checkout, shared private services, credentials, or a specific AI client. Each consumer may change the implementation later without depending on a template updater.
- Projects adopting Rill Framework should use the same conventional structures, interaction rules, and verification standards. Improve the guidance based on observed friction and real proof, not speculative framework features.
- Evaluate model robustness with bounded, comparable tasks on the real starter and objective checks when existing entitlements allow. Lower-capability or lower-cost models should benefit from clear structure, upstream documentation, strict types, deterministic checks, and small work units. This is a design goal, not a guarantee of any model's competence. Never claim model-independent delivery without observed evidence.

### Verification cost and tiers

Verification is tiered so routine work does not pay the full-suite cost; see [verification-tiers.md](verification-tiers.md) for the tiers, EditorConfig baseline, Lefthook and Commitlint configuration, and browser rules. Keep the following invariants regardless of tier:

- Default fast verification must not require a browser. Browser E2E runs only for material UI/user-journey changes or explicit acceptance criteria, reuses an installed compatible browser and the persistent Playwright cache, and never downloads a browser during ordinary checks.
- Tiering narrows scope; it never weakens type, unit, architecture, dead-code, security, or accessibility checks. Do not replace a scoped check with a weaker one to save time.
- Report which tiers ran and which were skipped or not applicable. Unreported is not passing, and a skipped browser check is disclosed as skipped.
- Use CI as the fallback for a materially required check the local host cannot run, not as the primary development loop.

## Upstream references

These are starting points for implementation, not substitute evidence for an integrated build.

- [Turborepo: create-turbo](https://turborepo.dev/docs/reference/create-turbo)
- [Turborepo: installation](https://turborepo.dev/docs/getting-started/installation)
- [shadcn/ui: monorepos](https://ui.shadcn.com/docs/monorepo)
- [shadcn/ui: TanStack Start](https://ui.shadcn.com/docs/installation/tanstack)
- [Base UI](https://base-ui.com/)
- [TanStack Start](https://tanstack.com/start)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Motion](https://motion.dev/)
- [Hono](https://hono.dev/)
- [Zod](https://zod.dev/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [Better Auth](https://www.better-auth.com/)
- [Oxc type checker](https://oxc.rs/docs/guide/usage/typechecker)
- [Vitest](https://vitest.dev/)
- [Playwright](https://playwright.dev/)
- [Cloudflare: TanStack Start](https://developers.cloudflare.com/workers/framework-guides/web-apps/tanstack-start/)
- [Cloudflare: Email Service](https://developers.cloudflare.com/email-service/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [pstack](https://github.com/cursor/plugins/tree/main/pstack)
- [GitHub Spec Kit](https://github.com/github/spec-kit)
- [Magpie](https://github.com/yetone/magpie)
