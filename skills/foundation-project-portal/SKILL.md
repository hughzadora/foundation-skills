---
name: foundation-project-portal
description: Audit or create a high-quality GitHub project portal — repository metadata, README, badges, screenshots, and Social Preview — from verified project evidence. Use when preparing a repository's public front page or correcting an inaccurate or incomplete one.
---

# GitHub project portal

The repository page is the first product surface most people see. Make it accurate, current, and easy to evaluate. The portal is a concise public entry point; the canonical product Markdown, architecture documents, and code remain the technical source of truth.

## Two modes

- **Audit:** inspect the existing repository page and report concrete defects: stale screenshots, unverifiable badges, broken links or commands, inflated claims, missing license or security reporting, and README content that duplicates or contradicts the canonical docs.
- **Create:** build or rebuild the portal from verified evidence only. Every claim must trace to the repository, its published artifacts, or a recorded release.

Never invent a metric, screenshot, badge, release status, or feature. If evidence is missing, leave the item out and list it as a gap.

## Portal surfaces

Work through each surface; the project may legitimately omit some.

| Surface | What belongs there |
| --- | --- |
| Repository description | One sentence stating what the project is and who it serves. |
| Homepage | The real product or documentation URL, or empty. Do not point at a placeholder. |
| Topics | A small set of accurate discovery terms. No keyword stuffing. |
| README | Value proposition, working first-use path, architecture overview, and links to canonical docs. |
| Badges | Only verified, meaningful ones: real CI status, real supported versions, real license. |
| Screenshots or demo | Real, current captures of the actual product, or a real demo link. |
| Quick start | Commands that were run against the current release and work from a clean checkout. |
| Documentation entry point | A link to the canonical docs index, not a copy of its content. |
| Contribution guidance | How to propose work, the local check command, and the commit/PR conventions. |
| Security reporting | A real private reporting channel; never invite public disclosure of vulnerabilities. |
| License | The actual license file and its name. |

## Visual and editorial direction

Choose the direction that matches the product, and keep it to the product's own identity. Do not copy another project's branding or imply affiliation.

**Product and marketing projects** — reference Stripe and Apple:

- One clear value proposition near the top; a short paragraph, not a wall of text.
- Restrained typography and generous spacing; headings carry the structure.
- Real product imagery that shows the actual experience, not abstract decoration.
- A working quick start within the first screen or two of scrolling.

**Console and dashboard projects** — reference shadcn/ui:

- Technical clarity first: what the tool does, for whom, and the exact command or path to start.
- Compact, scannable navigation and a short architecture or feature map.
- Real screenshots of the actual interface with readable data; never mockups of unimplemented screens.
- Consistent status presentation: version, maturity, and supported platforms stated plainly.

Both directions: plain language, short paragraphs, no decorative badge walls, and no fabricated activity indicators (fake stars, downloads, or contributor counts).

## Maturity

State the project's maturity honestly, in the README and the repository description:

- **Active** — maintained, with recent real work and supported releases.
- **Experimental** — usable but the API or behavior may change without notice.
- **Maintenance** — critical fixes only; no new features.
- **Pre-release** — not yet usable; say so instead of implying readiness.
- **Archived** — no longer maintained; say so and point at the successor if one exists.

Maturity claims must match the actual commit and release history. Do not describe a prototype as production-ready.

## Social Preview

Create Social Preview artwork only when the product identity and real visual assets support it. Otherwise leave it empty rather than ship a generic or fabricated image.

Follow GitHub's current constraints: a PNG, JPG, or GIF under 1 MB, at least 640×320 pixels and 1280×640 for best display. Prefer a solid background over a transparent one so it renders predictably across platforms. Verify the uploaded result renders correctly. The artwork must use the product's real name and identity; do not imply an affiliation it does not have.

## Quality checklist

Before delivering, verify each item against the actual rendered page and the repository:

- [ ] Description, homepage, and topics are accurate and current.
- [ ] The value proposition is concise and specific to this product.
- [ ] The quick-start commands were run against the current release from a clean checkout.
- [ ] Every badge is real, current, and meaningful; none is decorative or unverifiable.
- [ ] Every screenshot shows the actual current product; none shows an unimplemented feature.
- [ ] Links to docs, demo, license, and security reporting resolve.
- [ ] Maturity and status statements match the real commit and release history.
- [ ] Headings, spacing, and hierarchy render correctly on desktop and mobile widths.
- [ ] Images have meaningful alt text; the README has no inaccessible content.
- [ ] The README links to the canonical product Markdown and docs index instead of duplicating them.
- [ ] No copied branding, implied affiliation, or invented metric.

## README boundaries

The README is the public portal, not a second specification. Keep the value proposition, first-use path, and a short architecture overview here; link to the canonical product document, architecture documents, and `docs/index.md` for detail. When a product claim changes, update the canonical document first and then the portal's summary, so the two do not drift.

## Delivery

Record the audit findings or the new portal's evidence in the GitHub issue. Verify the rendered repository page, not only the Markdown source: check links, images, mobile width, and the Social Preview result. Report any item that could not be verified as a gap.
