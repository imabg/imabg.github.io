# Articles Content

## Overview
Long-form written notes and reading summaries. Each `.md` file is a Hugo content page rendered by `layouts/articles/single.html`.

## Interface
- `bigtable.md` — Reading notes on Google Bigtable.
- `solid-go.md` — Reading notes on SOLID principles in Go.
- `_index.md` — Section landing page; rendered by `layouts/articles/list.html`.
- [MapReduce Article Bundle](./mapreduce/README.md) — Leaf page bundle with images.

## Invariants
- Articles must include front matter with `title` and optionally `date`, `tags`, `categories`.
- All article content is authored in Markdown with Goldmark rendering (`unsafe = true`).

## Side Effects
- Pages are emitted to `public/articles/<slug>/index.html` during build.

## Verification
- Run: `hugo`
