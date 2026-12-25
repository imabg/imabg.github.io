# Tags Taxonomy Content

## Overview
Hugo [taxonomy](https://gohugo.io/content-management/taxonomies/) pages for topic tags. Tags aggregate articles, papers, and conferences by shared topics.

## Interface
- `_index.md` — Top-level tags index; rendered by `layouts/tags/list.html`.
- [LLM Tag](./llm/README.md) — Example tag term page.

## Invariants
- `hugo.toml` adds no custom taxonomies; Hugo's default `tags` and `categories` taxonomies are active.
- Tag pages are automatically generated from front matter (`tags: [...]`) in `content/articles/` and from `.topics` arrays in `data/papers.yaml` and `data/conferences.yaml`.

## Side Effects
- Term pages are emitted to `public/tags/<tag>/index.html`.

## Verification
- Run: `hugo`
