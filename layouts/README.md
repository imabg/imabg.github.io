# Layouts

## Overview
Hugo [templates](https://gohugo.io/templates/) that define the HTML structure of the site. The layout lookup order resolves from most specific to most general (`_default`).

## Interface
- [_default](./_default/README.md) — Base layout shell and fallback templates.
- [articles](./articles/README.md) — Single article and article archive templates.
- [books](./books/README.md) — Technical books reading list template.
- [conferences](./conferences/README.md) — Conference talks list template.
- [papers](./papers/README.md) — Research papers archive template.
- [tags](./tags/README.md) — Taxonomy index and term templates.
- [partials](./partials/README.md) — Reusable component partials.

## Invariants
- Every page ultimately extends `_default/baseof.html`.
- Partials are the primary mechanism for shared UI components.
- Templates must gracefully handle missing data (empty sections, failed remote fetches).

## Side Effects
- All layouts render to static HTML in `public/` during build.

## Verification
- Run: `hugo`
