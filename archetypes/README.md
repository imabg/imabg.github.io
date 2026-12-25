# Archetypes

## Overview
Hugo [archetypes](https://gohugo.io/content-management/archetypes/) used as scaffolding for new content files.

## Interface
- `articles.md` — Archetype for new article posts under `content/articles/`.
  - Front matter keys: `title`, `date`, `draft`, `tags[]`, `categories[]`.
  - Title is auto-generated from filename via `replace .File.ContentBaseName "-" " " | title`.

## Invariants
- `draft: true` is set by default so new posts do not publish immediately.
- `tags` and `categories` are initialized as empty arrays.

## Side Effects
- None (archetypes are read only during `hugo new`).

## Verification
- Run: `hugo new articles/my-notes.md`
