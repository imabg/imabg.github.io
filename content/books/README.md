# Books Content

## Overview
Section landing for the technical books reading list. The actual book data lives in `data/books.yaml`; this directory provides the content page wrapper.

## Interface
- `_index.md` — Section index rendered by `layouts/books/list.html`.

## Invariants
- `layouts/books/list.html` reads `hugo.Data.books` directly; this page only supplies the heading and wrapper.

## Side Effects
- Emitted to `public/books/index.html`.

## Verification
- Run: `hugo`
