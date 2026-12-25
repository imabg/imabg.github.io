# Partial Templates

## Overview
Reusable Hugo partials invoked by page templates and other partials. All live under `layouts/partials/` and are called with `partial "name.html" .`.

## Interface
- `head.html` — `<head>` element: charset, viewport, title, meta tags, canonical, OpenGraph, favicons, theme-color, and stylesheet links.
  - Inlines a critical script to avoid theme flash (reads `localStorage.theme` before paint).
  - Loads `css/main.css` first, then `home.css`, `papers.css`, `articles.css`, `conferences.css`, and `tags.css` (each only if the resource exists).
  - In production: minifies and fingerprints each linked stylesheet.
- `header.html` — Site header: wordmark logo, main navigation (`site.Menus.main`), mobile nav toggle, and theme toggle button.
- `footer.html` — Site footer: copyright year and social/external links.
- `reading.html` — "Currently reading" section for the homepage. Reads `hugo.Data.reading.items` (excluding items whose `type` is `book`) and `hugo.Data.books` (only `status: reading`); also invokes `goodreads.html`.
- `goodreads.html` — Fetches and renders Goodreads "currently-reading" shelf via RSS.
  - Build-time remote fetch: `resources.GetRemote` to `https://www.goodreads.com/review/list_rss/<userId>?shelf=currently-reading&per_page=20` with a 15s timeout.
  - Tracks four states: `missing` (no `goodreadsUserId`), `error` (fetch or parse failure), `empty` (shelf has no items), `ok`.
  - Falls back gracefully on network or parse errors; `warnf` logs the reason.
- `reading-row.html` — Renders a single reading item (paper or book) with cover image, title, authors, and source.
- `article-list-item.html` — Card for an article in list views.
- `articles-preview.html` — Homepage preview of the three most recent articles.
- `papers-preview.html` — Homepage preview of the three most recently completed papers.
- `conferences-preview.html` — Homepage preview of the first three entries in `site.Data.conferences` (loads `css/conferences.css` inline).
- `paper-card.html` — Card for a single paper entry.
- `conference-card.html` — Card for a single conference entry.
- `book-row.html` — Row for a single book entry (used in `layouts/books/list.html`).
- `post-tags.html` — Renders `#tag` links for a page's tags.
- `external-link.html` — External link helper: `target="_blank"`, `rel="noopener noreferrer"`, optional `rel="me"`, SVG icons, and visually-hidden "(opens in a new tab)" label.
- `external-icon.html` — SVG external-link icon with optional visually-hidden suffix.
- `is-external.html` — Predicate helper: returns `true` if a URL has a different host than `site.BaseURL`.
- `social-links.html` — Social profile links (LinkedIn, Twitter) using `external-link.html`.
- `xml-text.html` — XML text extraction helper for RSS payloads (handles `#text`, `-innerxml`, or raw values).

## Invariants
- Partials must never produce invalid HTML when data is missing; use `with` guards.
- `goodreads.html` must not fail the build on network error; it uses `try` + `warnf`.
- All external links produced by `external-link.html` carry `rel="noopener noreferrer"` (plus `me` when `relMe` is set).

## Side Effects
- `goodreads.html`: build-time HTTP request to Goodreads RSS.
- `theme.js` runtime: writes `localStorage` and mutates `<html data-theme>`.
- `nav.js` runtime: mutates `data-nav-open` and `aria-expanded`.

## Verification
- Run: `hugo`
