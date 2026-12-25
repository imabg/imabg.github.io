# Content

## Overview
Hugo [content pages](https://gohugo.io/content-management/) organized by section. Each subdirectory maps to a site section with its own templates.

## Interface
- [Articles](./articles/README.md) — Long-form reading notes and summaries.
- [Books](./books/README.md) — Section landing for the technical books list.
- [Conferences](./conferences/README.md) — Section landing for conference talks.
- [Papers](./papers/README.md) — Section landing for research papers.
- [Tags Taxonomy](./tags/README.md) — Topic taxonomy pages.

## Invariants
- Each section has an `_index.md` to define its landing page title and template binding.
- Articles use leaf bundles (e.g., `articles/mapreduce/index.md`) when bundling page resources.
- Markdown content is rendered with Goldmark; `unsafe = true` allows inline HTML.

## Side Effects
- Content pages are rendered to `public/<section>/<slug>/index.html`.

## Verification
- Run: `hugo`
