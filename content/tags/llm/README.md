# LLM Tag Term Page

## Overview
Taxonomy term page for the `llm` tag. The page title is `LLM`; Hugo renders it with `layouts/tags/term.html`.

## Interface
- `_index.md` — Term page front matter (`title: LLM`).

## Invariants
- The term page is resolved by `layouts/tags/term.html` (not `layouts/tags/list.html`, which renders the `/tags/` index).
- The displayed heading is `{{ .Title | humanize | title }}`, so the front-matter title is transformed for display.
- Matching is urlized: the term key `llm` is compared against `topics` values in `data/papers.yaml` and `data/conferences.yaml` and against article `tags`.

## Side Effects
- Emitted to `public/tags/llm/index.html` during build.

## Verification
- Run: `hugo`
