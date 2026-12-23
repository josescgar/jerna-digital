# ADR 0011: Fraction Redesign

## Status

Accepted

## Context

The previous design was generic (gradient headings, icon cards, a pulsing badge) and the content presented the site as a showcase of AI-agentic development. That was novel in 2025; it is expected now, and dwelling on it undermined the offer. ADR 0007 had explored variations by overriding tokens over shared sections, so they all shared one layout.

Three self-contained directions were built and compared. "Fraction" was chosen.

## Decision

### One idea

"How much CTO do you need?" is answered by dragging a pie, in eighths. Every graphic on the site is a plate or a slice of one: services, career, process, the free half hour, the FAQ toggles.

### The amount is the theme

- `data-eighths` on `<html>` selects a palette of three colours (`--bg`, `--pie`, `--ink`). The dial changes it and stores it in `sessionStorage`, so other pages keep it. An inline script applies it before first paint.
- Each palette is defined with `light-dark()`, so the light/dark system (ADR 0005) still works through `data-theme`.
- A section can set its own `data-eighths`. `/services` shows each service in the colours its slice has on the dial.

### Styling

Bespoke sections use scoped `<style>` blocks and the palette variables. Tailwind stays for the form components and small utilities. One typeface (Gabarito) replaces Inter and DM Sans. Motion was only used for form fades and was replaced by CSS.

### Logo

"The last quarter": three quarters of a circle form a J and the accent quarter completes it. It is inlined as SVG so it takes the colours of the palette. Two alternatives were considered: a wordmark with an eighth cut from its "e", and the name set as a fraction.

### Content

- AI is one of four services and gets one section on the home page: workflows rebuilt so AI does most of the heavy lifting, with people approving the work, quality and security checks on every change, and DORA metrics to show the difference. The site no longer describes how it was built.
- The `jerna-digital` case study is retired and its URLs redirect to `/portfolio/`. Its working method became the content of the AI service.

### SEO

- `getLocalizedPath()` returns URLs with a trailing slash. GitHub Pages redirects the slashless form, so internal links and `hreflang` used to point at redirects and disagree with the canonical URL.
- Every page has its own title and description, and a JSON-LD graph: business, person and website everywhere, plus breadcrumbs, FAQ and article where they apply.
- All dial answers and links are in the HTML; the script only shows and hides them.
- On phones the answer sits above the dial, and the dial shrinks so both fit on the first screen. Below the dial, the answer changed off screen.
- There is a `404.html`, and one social image per language.

## Consequences

- New palettes must keep `--ink` and `--pie` readable on `--bg` in both themes. `tests/fraction.spec.ts` checks it.
- `scripts/generate-brand-assets.ts` regenerates favicons, `logo.png` and the social images from `src/assets/logo/`.
- `src/content/legal/` states what the site stores and who receives form data. Any new cookie, analytics tool or third-party service must be added there.
