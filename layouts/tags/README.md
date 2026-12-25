# Tags Layouts

## Overview
Templates for the Hugo `tags` taxonomy and its term pages. Aggregates content by topic across articles, papers, and conferences.

## Interface
- `list.html` — Top-level tags index.
  - Block: `main`
  - Aggregates counts from three sources:
    1. `site.Taxonomies.tags` (article tags).
    2. `site.Data.papers[].topics[]`.
    3. `site.Data.conferences[].topics[]`.
  - Renders sorted index with per-tag counts.
- `term.html` — Individual tag term page (e.g., `/tags/llm/`).
  - Block: `main`
  - Filters articles by section `articles`.
  - Filters papers and conferences by matching `.topics` to the current term.
  - Uses `paper-card.html`, `article-list-item.html`, and `conference-card.html` partials.

## Invariants
- Tag keys are urlized (`urlize`) for matching across data sources.
- Labels are humanized and title-cased for display.
- Empty tags or missing data render `Nothing tagged yet.` fallback.

## Side Effects
- Term pages are emitted to `public/tags/<tag>/index.html`.

## Verification
- Run: `hugo`
