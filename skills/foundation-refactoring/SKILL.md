---
name: foundation-refactoring
description: Clean up and simplify a working implementation after integration testing. Use to remove prototype residue, reduce complexity, improve naming and structure, add necessary explanatory comments, and write focused unit tests before final verification.
---

# Code cleanup and hardening

This phase improves the implementation without changing its approved behavior. Treat the integration-tested behavior as the contract.

## Process

1. Read the integration results and pin the behavior contract with existing tests or a small characterization check where coverage is missing.
2. Remove prototype code, diagnostics, dead branches, duplicate logic, unnecessary wrappers, stale files, and unused dependencies. Subtract before adding.
3. Simplify naming, module boundaries, types, and state ownership. Prefer a deep module with a small interface over scattered logic and one-caller glue.
4. Add comments only where they explain a non-obvious invariant, constraint, or rationale that cannot be made clear through code and types. Do not add narration, obvious comments, or workaround sermons.
5. Add focused unit tests for new domain logic, edge cases, invalid states, and regression risks. If cleanup reveals unused code or exports, review `Knip` or `Vulture` findings with domain knowledge before removal; account for dynamic imports, reflection, framework entry points, generated files, and public exports. Check Python dependency declarations through the project's existing manifest/tooling because Vulture does not inspect installed dependency declarations. Never bulk-delete from static findings. If the project has no applicable static tool, use existing project checks and record that limitation. If the change adds no independently testable logic, mark unit tests N/A with the reason. Assert observable behavior through the public interface; do not test private implementation details.
6. Keep integration and browser tests from the previous phase. Do not replace them with unit tests.
7. If cleanup reveals a real behavior defect or new product requirement, split it from the behavior-preserving refactor. Do not smuggle behavior changes into cleanup.
8. Run relevant tests as each small refactoring unit completes. Revert speculative cleanup that does not improve clarity, safety, or maintainability.

## Exit criteria

The implementation is simpler, prototype residue is gone, necessary comments and applicable unit tests are present, and the behavior contract remains intact. Record what changed and hand off to `foundation-verification`.
