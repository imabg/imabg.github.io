# Data Files

## Overview
YAML data files consumed by templates to render dynamic reading lists. These are Hugo [Data Templates](https://gohugo.io/templates/data-templates/) accessed via `site.Data.*`.

## Interface
- `reading.yaml` — Currently reading items (manually curated).
  - Schema per item: `title`, `authors`, `source`, `url`, `type` (`"item"` default, or `"book"`).
- `papers.yaml` — Completed research papers.
  - Schema per item: `title`, `authors`, `venue`, `topics[]`, `url`, `completedAt` (ISO date).
- `books.yaml` — Technical books.
  - Schema per item: `title`, `authors`, `source`, `url`, `status` (`"reading"` or `"read"`).
- `conferences.yaml` — Conference talks and videos.
  - Schema per item: `title`, `link`, `year`, `topics[]`.

## Invariants
- `completedAt` must be ISO-8601 date strings for sort stability in templates.
- `topics[]` entries drive taxonomy aggregation in `layouts/tags/list.html` and `layouts/tags/term.html`; tags are urlized for matching, so `distributed-systems` and `distributed systems` both resolve to `distributed-systems`.
- `status` values are strictly `"reading"` or `"read"`; anything else defaults to `"reading"` in `layouts/books/list.html`.
- `reading.yaml` may be empty (`items:`) — the manual group simply hides in `layouts/partials/reading.html`.
- Data is read as `site.Data.*` in most templates and `hugo.Data.*` in `layouts/books/list.html` and `layouts/partials/reading.html`; both refer to this directory.

## Side Effects
- `goodreads.html` partial fetches remote RSS at build time (`resources.GetRemote`) with a 15s timeout.
- Build-time network request to `https://www.goodreads.com/review/list_rss/<userId>?shelf=currently-reading&per_page=20`. `hugo.toml` `[security.http]` allowlists only `GET` and `application/*`/`text/*` responses.

## Verification
- Run: `hugo`
