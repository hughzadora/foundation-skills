---
name: foundation-design
description: Turn an approved intent and blueprint into a reviewable product design before implementation. Use for substantial user-facing changes, new screens, workflows, or interaction redesigns; produce an HTML visual artifact rather than relying on prose alone.
---

# Product design and visual specification

This phase defines what the user will experience. It is separate from rapid prototyping and separate from production implementation.

## Process

1. Read the approved intent brief, the approved product blueprint when one exists, and prototype findings. Do not reopen settled decisions without new evidence.
2. Inspect the existing product, design system, component library, and upstream UI patterns. Reuse established components and conventions where they fit. Do not impose a generic SaaS layout or a new design system without a demonstrated need.
3. Define the design direction: information hierarchy, content, layout, typography, semantic tokens, component usage, navigation, interaction states, responsive behavior, accessibility, and motion. Preserve product-specific brand freedom, using the visual direction below.
4. Build a reviewable HTML artifact that can run locally without changing production behavior. It should show the real content hierarchy and the important interactions, not merely a decorative static mockup.
5. Include the states relevant to the flow: default, hover/focus, selected, disabled, loading, empty, validation, error, success, and recovery as applicable. Show representative desktop and mobile layouts.
6. Use the real design-system components or their visual equivalents where practical. Clearly mark any placeholder behavior or content.
7. Inspect the rendered HTML in a browser at representative viewports. Check keyboard navigation, focus, contrast, overflow, and reduced-motion behavior. Fix obvious visual and interaction problems before asking for review.
8. Present the HTML artifact and a concise explanation of the important decisions. Ask for approval only on product choices that materially affect the experience. Record approved changes in the GitHub issue.

## Visual direction by experience

Pick the direction that matches the product surface, then adapt it to the product's own brand. The directions are concrete starting points, not a mandate to copy another company's identity.

**Product and marketing experiences** — reference Stripe and Apple:

- Restrained, confident typography with few sizes and a clear reading hierarchy; let one headline carry each section.
- Precise, generous spacing on a consistent scale; alignment and optical balance over decoration.
- Purposeful motion that shows cause and effect or eases a transition; never ambient animation for its own sake.
- Strong, purposeful product imagery or interface shots instead of generic stock art and decorative shapes.
- Minimal borders, shadows, and accents; use contrast, scale, and whitespace to create structure.

**Console and dashboard experiences** — reference shadcn/ui:

- Dense but readable layouts that prioritize scanning: consistent page headers, toolbars, and section rhythm.
- Coherent tables, forms, filters, and navigation built from the shared component system rather than one-off widgets.
- Neutral surfaces with a small number of semantic colors reserved for state: success, warning, destructive, and focus.
- Keyboard-first interaction with visible focus, predictable tab order, shortcuts where the workflow is repetitive, and complete empty, loading, and error states.

Both directions keep the shared component, accessibility, and token foundation. Do not switch design systems.

Keep shadcn/ui with Base UI as the default component foundation. Treat UI SDK (https://ui-sdk.dev/) as an optional headless behavior candidate only for a specific interaction the current stack does not cover well; do not add it by default or replace Base UI wholesale. Before adopting it, verify current maturity, API stability, accessibility behavior, maintenance, and license against the actual missing requirement.

## Exit criteria

- A user-facing HTML design artifact exists and has been rendered and inspected.
- Its intended interactions, responsive behavior, accessibility expectations, and important states are explicit.
- Material product/design choices are approved. An unresolved material choice means this phase is not complete.
- For material user-facing changes, the owner has reviewed and approved the HTML design before production implementation begins. If approval is not available, hold implementation of the affected UI rather than treating silence as approval. An explicit instruction to proceed without review is recorded as an owner override.

For non-visual work, do not invent a screen. Produce the smallest useful visual representation of the workflow or state model when it helps; otherwise record the interface and behavior contract in the issue and mark HTML UI design N/A with a reason.

When a design decision changes an accepted product or architecture decision, load `foundation-documentation`: update the owning Markdown and embedded Mermaid in the same change and supersede the replaced decision instead of rewriting its history. Decide this from the decision, not from whether a document was already edited.

The HTML artifact is a design reference, not production code. Keep it out of the production bundle and remove it after implementation unless it is deliberately retained as a design artifact.
