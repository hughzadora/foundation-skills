---
name: foundation-prototype
description: Build a quick, disposable prototype to answer a specific product, interaction, visual, or technical uncertainty before committing to a design. Use for substantial new work when a prototype can reduce a consequential decision risk.
---

# Rapid prototype

A prototype is a cheap instrument for answering a named question. It is not the first production implementation.

## Entry criteria

Read the approved intent brief and the approved product blueprint, when one exists. Name the uncertainty the prototype must resolve, such as layout, information density, navigation, interaction, state transitions, timing, or technical feasibility. If there is no consequential uncertainty, mark this phase N/A and proceed to design.

## Process

1. Search for relevant prior art and existing project patterns before inventing a new direction. For visual work, gather a small reference set when it will materially improve the options.
2. When the design space is genuinely open, explore two or three materially different approaches. Do not manufacture alternatives when the brief or established upstream pattern leaves one sensible approach.
3. Build in an isolated scratch location using the lightest tool that answers the question. For UI, prefer standalone HTML/CSS/JS. For behavior, use a small executable spike or state walkthrough.
4. No production abstractions, routine error handling, persistence, unit tests, or polish. Keep the prototype clearly labeled as disposable.
5. Make it easy to run and inspect. Expose relevant state and meaningful interaction outcomes instead of presenting a static screenshot as proof of behavior.
6. Compare the alternatives against the intent brief. Capture the observation, tradeoff, and recommendation in the GitHub issue.

## Exit criteria

The prototype has answered the named question and the recommended direction is clear, or the evidence shows the question remains unresolved. Hand the selected direction and any useful observations to `foundation-design`.

Never promote prototype code into production by default. Rebuild the approved behavior using the project's real stack and conventions. Remove throwaway files after the decision is captured; preserve them only when they are useful evidence and can be kept outside production source.
