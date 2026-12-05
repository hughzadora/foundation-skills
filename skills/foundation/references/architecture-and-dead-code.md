# Architecture boundaries and dead code

Use these checks only for a language present in the project. Do not install JavaScript tools in a Python-only project or Python tools in a JavaScript-only project. In mixed repositories, configure each tool against its own source roots.

| Codebase | Module boundaries and cycles | Likely unused files, exports, and symbols | Unused dependencies |
| --- | --- | --- | --- |
| JavaScript / TypeScript | [`dependency-cruiser`](https://github.com/sverweij/dependency-cruiser) | [`Knip`](https://github.com/webpro-nl/knip) | Knip |
| Python | [`import-linter`](https://github.com/import-linter/import-linter) | [`Vulture`](https://github.com/jendrikseipp/vulture) | Check the project's dependency manifest and existing package-manager tooling; Vulture does not analyze installed dependency declarations. |

## Upstream qualification

Check upstream maintenance, license, runtime support, and configuration docs when adopting or upgrading; do not copy a version number from this guidance into every project.

Checked 2026-12-05:

| Tool | Latest registry/release version observed | License | Runtime evidence |
| --- | --- | --- | --- |
| dependency-cruiser | 18.9.0 | MIT | npm `engines.node`: `^22 || ^24 || >=26` |
| Knip | 6.51.1 | ISC | npm `engines.node`: `^20.19.0 || >=22.12.0` |
| import-linter | 2.17 | BSD-2-Clause | PyPI lists 2.17; upstream 2.16 release notes state Python 3.10 was dropped and 3.15 added in 2.16; qualify the actual interpreter/package combination |
| Vulture | 2.16 | MIT | PyPI lists 2.16; upstream 2.16 supports Python 3.9–3.14 |

These are observations, not pinned recommendations. The pair of JavaScript tools has a common Node 22.12+ baseline. Python compatibility should be confirmed against the project's supported interpreter and current package metadata before adding either tool.

## Responsibilities and commands

### JavaScript / TypeScript

- `dependency-cruiser` extracts the import graph and enforces architectural rules, including cycles and forbidden dependency directions. Keep rules in the project's checked-in `.dependency-cruiser.cjs` or the config format supported by its installed release. Run `bunx depcruise --config .dependency-cruiser.cjs src` (or the equivalent local package-manager command) from the package/repository root.
- `Knip` identifies likely unused files, exports, dependencies, and other project symbols using entry points and framework plugins. Configure real entry points and workspace boundaries in `knip.json` or `knip.ts`; run `bunx knip --config knip.json` from the correct workspace root.
- For a multi-package repository, define whether the checks run per package or at the workspace root, and use explicit project globs. Do not assume one root configuration understands every deployable's entry points.

Minimal dependency-cruiser example (adapt source aliases and layers to actual architecture): add a compatible TypeScript parser such as `typescript` to the project's development dependencies when scanning TypeScript. Without a supported parser/transpiler, dependency-cruiser may skip TypeScript sources.

```js
module.exports = {
  forbidden: [
    { name: 'no-circular', severity: 'error', from: {}, to: { circular: true } },
    {
      name: 'domain-does-not-import-ui',
      severity: 'error',
      from: { path: '^src/domain' },
      to: { path: '^src/ui' },
    },
  ],
  options: { tsConfig: { fileName: 'tsconfig.json' } },
};
```

Minimal Knip example (replace the entry glob with the real application/package entries; framework plugins may add entries):

```json
{
  "$schema": "https://unpkg.com/knip@6.51.1/schema.json",
  "entry": ["src/main.ts"],
  "project": ["src/**/*.{ts,tsx}"]
}
```

### Python

- `import-linter` enforces package/module import contracts and detects cycles through its `layers`/`acyclic_siblings` contracts. Keep `[tool.importlinter]` configuration in `pyproject.toml`; run `uv run lint-imports` from the package root.
- `Vulture` identifies likely unused Python code, while unused dependency declarations must be checked separately in the project's dependency manifest/tooling. Configure real source and test paths in `[tool.vulture]`; run `uv run vulture --config pyproject.toml` from the package root.
- Set `root_package` and `include_external_packages` based on the real package. Import Linter reports contracts for the graph it can resolve; it does not replace runtime tests.

Minimal `pyproject.toml` examples (adapt package name, layers, and paths). The configured package root must be importable in the selected environment; for a `src/` layout, install the project or set `PYTHONPATH=src` before running the check.

```toml
[tool.importlinter]
root_package = "myapp"
include_external_packages = true

[[tool.importlinter.contracts]]
name = "No cycles"
type = "acyclic_siblings"
ancestors = ["myapp"]

[[tool.importlinter.contracts]]
name = "Domain cannot depend on UI"
type = "forbidden"
source_modules = ["myapp.domain"]
forbidden_modules = ["myapp.ui"]

[tool.vulture]
paths = ["src/myapp", "tests"]
min_confidence = 60
exclude = ["build", "dist"]
```

Use the project's normal dev dependency manager to add only the applicable tools. Do not use floating `latest` in a checked-in lockfile; qualify a supported release, add it to the normal development dependency group, and commit the lockfile through the project's standard process. Exclude generated files and explicitly declared tool fixtures when the tool supports it, keeping exclusions narrow and reviewed.

## Lifecycle integration

- **Migration:** before changing structure, inventory applications, packages, module boundaries, import directions, cycles, existing custom checks, and generated/entry-point conventions. Run existing architecture checks when available and record their baseline. Do not “fix” baseline findings as part of inventory.
- **Implementation:** when architecture contracts already exist, run the applicable dependency tool while adding imports. Keep new imports within approved directions and resolve newly introduced cycles. Do not add the tool solely for a small feature.
- **Refactoring:** run Knip or Vulture to find candidates before removing files, exports, symbols, or dependencies. Review each candidate against domain knowledge and runtime behavior, including dynamic imports and reflection. Remove only confirmed dead code and rerun the relevant behavior tests.
- **Verification:** run architecture contracts and dead-code checks against the exact final candidate. Compare with the recorded baseline; explain new findings, accepted exceptions, and any existing failures in the issue/PR.

## False positives and findings

Framework-discovered routes, plugin entry points, CLI commands, dependency injection, reflection, dynamic imports, package public exports, generated code, test discovery, and external consumers can make static findings incomplete or misleading. Configure entries and narrow exclusions based on actual runtime contracts. Do not use blanket ignore lists or lower thresholds merely to obtain a green run. Do not claim static analysis proves a symbol has no dynamic runtime references.

A finding is a review candidate, not a delete instruction. For each finding, establish its scope and reason, inspect callers and public contracts, check framework/runtime discovery, remove only when safe, and run relevant tests. Preserve existing project checks unless equivalent coverage is demonstrated; remove duplicate custom checks only after comparing their rules and verified outputs with the upstream tool.

## Isolated smoke-fixture evidence

The repository issue tracks the dated commands and outcomes for isolated JS/TS and Python fixtures. Fixtures must include both an allowed dependency graph and deliberate boundary/cycle/dead-code violations. Do not treat an example configuration as validated until the commands have been run against fixtures or real projects.
