# Conferences Layouts

## Overview
Template for the `conferences` section. Renders data from `data/conferences.yaml`.

## Interface
- `list.html` — Conferences list page template.
  - Block: `main`
  - Conditionally loads `css/conferences.css` stylesheet via `resources.Get`.
  - Iterates `site.Data.conferences`.
  - Uses `conference-card.html` partial for each entry.

## Invariants
- `conferences.css` is loaded only if the resource exists.
- Empty data renders `"No conferences yet."` fallback text.

## Side Effects
- Emitted to `public/conferences/index.html`.

## Verification
- Run: `hugo`
