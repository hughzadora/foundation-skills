---
name: foundation-intent
description: Distill a raw product request or idea into a clear, evidence-grounded intent brief before designing or implementing substantial work. Use when a user brings an incomplete idea, feature request, problem statement, or unstructured feedback that needs clarification and scope control.
---

# Intent and information distillation

Turn the user's raw intent into a small, accurate brief that a product and engineering team can act on. Preserve what the user meant; do not inflate ideas into requirements.

## Process

1. Read the request and relevant project context first. Inspect existing issues, product docs, implementation, and previous decisions where relevant. Do not ask the user to repeat information already available.
2. Separate **user-stated facts and decisions**, **observed project facts**, **external claims**, **agent inferences**, and **unknowns**. Verify factual questions with tools or authoritative sources where possible.
3. Distill the problem before proposing a solution. Identify who experiences it, what they are trying to do, what currently fails or is missing, and why it matters.
4. Define the desired outcome and observable acceptance. Include goals, non-goals, constraints, dependencies, and explicit anti-goals where they matter.
5. Remove unsupported assumptions, duplicate ideas, speculative future scope, and implementation detail that does not change the product outcome.
6. Ask only about decisions that materially change the result and cannot be derived from evidence. Use the host's native structured question tool when available. Give concise alternatives, consequences, and a recommendation. Use one direct question if the native tool is unavailable.
7. If material product or design choices remain open, hand them to `brainstorming`. Use `grilling` only when the user asks to stress-test a plan or a consequential decision needs explicit adversarial examination. Do not turn every request into an interview.

## Output

Record a concise brief in the existing GitHub issue:

- **Problem:** what is wrong or missing, grounded in evidence.
- **Intended outcome:** what should become possible or better.
- **Users and context:** who is affected and in what situation.
- **Acceptance:** observable conditions that demonstrate success.
- **Scope:** goals and non-goals.
- **Constraints:** confirmed technical, operational, privacy, security, budget, and compatibility limits.
- **Confirmed decisions:** only decisions actually made by the user.
- **Open decisions:** only unresolved product choices that need the user's judgment.
- **Assumptions:** agent proposals clearly labeled as such.

Do not create a separate spec file for a brief that fits clearly in the issue. Use the project's native Spec Kit only when complexity warrants it. This phase does not authorize implementation.
