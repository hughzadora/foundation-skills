---
name: foundation-blueprint
description: Produce one concise, diagram-first product blueprint in the authoritative product Markdown before prototyping or design. Use after intent distillation and any required brainstorming or grilling decisions, when a substantial change needs a reviewable product structure.
---

# Product blueprint

A blueprint is the shortest visual model that lets the Owner confirm what the product is before anyone builds it. It visualizes approved intent; it does not replace intent, invent requirements, or become a prose PRD.

## Entry criteria

Read the approved intent brief and any brainstorming or grilling decisions. Do not reopen settled choices without new evidence. If the change is trivial or introduces no new product structure, record `N/A` with the reason and continue to the next phase.

## One authoritative document

Write the blueprint into the project's validated Markdown documentation system; load `foundation-documentation` first. If the project has no documentation system yet, establish the smallest one there before writing the blueprint. Keep one product document per product area, for example `docs/product.md` with `type: product`. The blueprint lives in that product document; it does not add a separate `blueprint` document type or a second specification tree.

Use frontmatter `status: draft` while the Owner has not approved the structure, and change it to `active` with an updated `updated` date after approval. Regenerate or validate the documentation index as the project's documentation skill requires. When a later change materially alters the approved product structure, supersede the affected document rather than silently rewriting its history.

The document contains:

- A short statement of the problem, the intended outcome, and the primary users, taken from the intent brief.
- The diagram views listed below, each introduced by one or two sentences.
- **Decisions**, **Unknowns**, and **Owner approval points** as short lists. This is the only prose the Owner needs to read; do not restate the full intent brief.

## Diagram views

Include only the views that carry real information for this product. A small product may need just a product map and a main journey; a larger one may add state transitions and system context. Do not force every diagram type onto every product.

| View | Shows |
| --- | --- |
| Product map | Actors, their jobs, and the capabilities that serve them. |
| Main user journey | The primary end-to-end path from trigger to outcome, including the main failure or recovery branch when it matters. |
| Key state transitions | The states of the central domain object or workflow and the events that move between them. |
| High-level system context | The product's main modules or external systems and their relationships, at a level that frames later design and architecture. |

Rules:

- Embed Mermaid as fenced blocks inside the same authoritative Markdown document. Do not create `.mmd` files, a `docs/diagrams/` tree, a second diagram document, or a duplicated diagram source.
- Use product and domain language in labels. Use implementation identifiers only in the system-context view, and only when they are already the project's shared vocabulary.
- Draw what the intent brief and approved decisions support. When behavior is undecided, show the uncertainty explicitly or leave it out and list it under **Unknowns**; never let a diagram imply an unapproved requirement.
- Keep each diagram small enough to review in one view. Split a diagram when its labels or edges stop being readable.

An optional local HTML preview may render the same Markdown and Mermaid source for easier review. Treat it as a disposable view: derive it from the document, do not maintain it separately, and do not commit it as a second source of truth. Remove it after approval unless it is retained deliberately as evidence outside production source.

## Existing codebase reconnaissance

Only when the project already has code. Inspect structure before searching behavior:

1. Use `ast-grep-outline` to map files, exports, imports, and direct members.
2. Use `ast-grep` to find the symbols and call patterns relevant to the blueprint.
3. Combine that with repository docs, manifests, and existing tests to describe the high-level module context.

AST output describes syntax, not the domain. Do not present a syntax tree, call graph, or file listing as a product map or architecture model, and do not use these tools as a substitute for business modelling. For a greenfield project, skip this step; do not require AST tooling to start a new product.

If `ast-grep` or `ast-grep-outline` is not installed, say so and fall back to repository documentation and text search. Do not claim the tool ran.

## Owner review

Present the rendered blueprint, or its Markdown source when no renderer is available, with only the short **Decisions**, **Unknowns**, and **Owner approval points** lists. Ask the Owner to approve or correct the product structure. Record the actual response in the GitHub issue. A correction is not approval: apply it, then ask for approval of the corrected structure. Keep the document `draft` and do not proceed to prototype or design for the affected scope until the Owner approves the current structure or explicitly overrides.

## Exit criteria

- One authoritative product Markdown document holds the needed Mermaid views and is validated by the project's documentation check.
- The Owner has approved the current structure, and the approval is recorded. A correction is applied and re-presented before approval counts.
- Decisions and unknowns are explicit; the document is `active` after approval.
- Hand off the approved blueprint and its issue link to `foundation-prototype`. When prototyping is not needed, hand off directly to `foundation-design`.
