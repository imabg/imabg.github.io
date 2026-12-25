# Papers Layouts

## Overview
Template for the `papers` section. Renders data from `data/papers.yaml`.

## Interface
- `list.html` — Papers archive list page template.
  - Block: `main`
  - Sorts `site.Data.papers` by `completedAt` descending.
  - Uses `paper-card.html` partial for each entry.

## Invariants
- `completedAt` must be parseable as a date for `sort` to behave correctly.
- Empty data renders `"No papers yet."` fallback text.

## Side Effects
- Emitted to `public/papers/index.html`.

## Verification
- Run: `hugo`
