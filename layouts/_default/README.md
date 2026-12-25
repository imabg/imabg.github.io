# Default Layouts

## Overview
Base and fallback templates used when a more specific layout is not present.

## Interface
- `baseof.html` — Root layout shell for all pages.
  - Includes `head.html`, `header.html`, and `footer.html` partials.
  - Defines the `main` block.
  - Loads `theme.js` and `nav.js` as deferred, fingerprinted scripts in production.
- `single.html` — Default single-page layout (fallback for content pages).
  - Block: `main`
  - Renders article with page header, date, categories, tags, and prose body.
- `list.html` — Default list layout (fallback for section and taxonomy lists).
  - Block: `main`
  - Renders pages sorted by date descending.
- [Render Hooks](./_markup/README.md) — Markdown link render hook.

## Invariants
- `baseof.html` must be the outermost template for every page type.
- All production assets are minified and fingerprinted (`hugo.IsProduction`).

## Side Effects
- Emits standard HTML pages to `public/` hierarchy.

## Verification
- Run: `hugo`
