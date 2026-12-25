# Articles Layouts

## Overview
Templates for the `articles` Hugo section.

## Interface
- `single.html` — Single article page template.
  - Block: `main`
  - Uses `post-tags.html` partial for tag links.
  - Uses `.Date` formatted as `02-01-2006` with `<time datetime="2006-01-02">`.
- `list.html` — Articles archive list.
  - Block: `main`
  - Sorts `.Pages.ByDate.Reverse`.
  - Uses `article-list-item.html` partial for each entry.

## Invariants
- Articles must have `.Date` for chronological sorting.
- Empty section renders `"No articles yet."` fallback text.

## Side Effects
- Emitted to `public/articles/<slug>/index.html` and `public/articles/index.html`.

## Verification
- Run: `hugo`
