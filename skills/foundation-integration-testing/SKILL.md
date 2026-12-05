---
name: foundation-integration-testing
description: Verify a first implementation through integration tests and realistic end-to-end user journeys, then conduct genuine user testing where participants are available. Use after the first implementation pass and before cleanup.
---

# Integration and user testing

Verify that the implemented system works across real module boundaries and supports the user's actual task. Do not confuse unit tests, agent simulations, and real user testing.

## Process

1. Read the intent acceptance criteria and approved design. Build a concise set of user journeys from them.
2. Add or update integration and browser tests that exercise public interfaces and observable behavior across the relevant modules. Prefer the project's existing test tools and test environment. Run the affected-scope tier rather than the full suite.
3. Exercise the built application or real integration surface, not only mocks or isolated helpers. Include the main success path and relevant invalid-input, failure, retry, and recovery paths.
4. Use realistic data and workflows. Keep test fixtures isolated from production data and external customer systems.
5. Where the change affects user experience, perform an agent-operated browser walkthrough as an engineering check. Reuse an installed compatible browser and the persistent Playwright cache; do not download a browser. Do not call this real user testing.
6. Conduct user testing with actual representative users when available. Give them task-based scenarios without coaching them through the interface. Observe completion, confusion, errors, and recovery. Record what was observed, not what participants were presumed to think.
7. If no representative users are available, say `user testing not run`, prepare a short task script, and continue safe work. An agent, screenshot, or the project owner alone is not automatically a representative user study.
8. Fix integration defects that are clearly within the approved scope. If evidence reveals a material product/design change, return to `foundation-design` and obtain the necessary decision before changing the contract.

## Exit criteria

The main integration journeys pass, browser journeys pass or are not applicable with a reason (material UI/user-journey change or an explicit acceptance requirement), material failure paths have been exercised, and user-testing status is explicit: completed with evidence, not available, or not applicable. Hand off findings and test results to `foundation-refactoring`.
