# Conferences Content

## Overview
Section landing for conference talks and videos. The actual conference data lives in `data/conferences.yaml`; this directory provides the content page wrapper.

## Interface
- `_index.md` — Section index rendered by `layouts/conferences/list.html`.

## Invariants
- `layouts/conferences/list.html` reads `site.Data.conferences` directly.

## Side Effects
- Emitted to `public/conferences/index.html`.

## Verification
- Run: `hugo`
