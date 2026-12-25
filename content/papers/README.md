# Papers Content

## Overview
Section landing for research papers. The actual paper data lives in `data/papers.yaml`; this directory provides the content page wrapper.

## Interface
- `_index.md` — Section index rendered by `layouts/papers/list.html`.

## Invariants
- `layouts/papers/list.html` reads `site.Data.papers` directly.
- `_index.md` defines legacy `aliases` (`/whitepapers/LIT-index`, `/posts/dynamodb`, etc.) so old URLs redirect to `/papers/`.

## Side Effects
- Emitted to `public/papers/index.html`.

## Verification
- Run: `hugo`
