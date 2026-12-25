# Books Layouts

## Overview
Template for the `books` section reading list. Renders data from `data/books.yaml`.

## Interface
- `list.html` — Books list page template.
  - Block: `main`
  - Splits `hugo.Data.books` into two slices:
    - `$reading` — `status == "reading"` (default).
    - `$read` — `status == "read"`.
  - Uses `book-row.html` partial for each entry.

## Invariants
- Books without a `status` field default to `"reading"`.
- Both reading and read sections must have stable ordering (source YAML order is preserved).

## Side Effects
- Emitted to `public/books/index.html`.

## Verification
- Run: `hugo`
