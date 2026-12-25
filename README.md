# imabg.github.io Blueprint

Personal site for [Abhay Goswami](https://imabg.github.io). Notes and updates on backend systems, plus what I’m currently reading.

Built with [Hugo](https://gohugo.io/). GitHub Pages deploys on every push to `master`, and again every Sunday so the Goodreads shelf stays current.

## System Overview
A static Hugo site with an Apple Design System–inspired visual language. The build uses Hugo Pipes to minify and fingerprint CSS/JS in production. Content is authored in Markdown; reading lists are driven by YAML data files. Goodreads is pulled at build time via `resources.GetRemote`, so the published site stays fully static with no client-side data fetching.

## Local Interface & Invariants
- `hugo.toml` — Site configuration.
  - `baseURL = "https://imabg.github.io/"`, `title = "Abhay Goswami"`, `defaultContentLanguage = "en"`, `enableRobotsTXT = true`, `pagination.pagerSize = 20`.
  - `markup.goldmark.renderer.unsafe = true` allows inline HTML in Markdown.
  - `markup.highlight.style = "github"`, `noClasses = true`, `lineNos = false`.
  - `[menus.main]` defines Papers, Articles, Conferences, Technical Books, Tags.
  - `[outputs]` emits `HTML` for both `home` and `section`.
  - `[permalinks] articles = "/articles/:contentbasename/"` — article URLs are flat slugs, not nested folders.
  - `[security.http]` allowlists only `GET` methods and `application/*`/`text/*` media types for remote fetches.
  - No custom taxonomies are added; Hugo's default `tags` and `categories` taxonomies are active.
- `layouts/index.html` — Homepage template: hero section, `reading.html`, then `papers-preview.html`, `articles-preview.html`, and `conferences-preview.html` (each guarded by `templates.Exists`).
- `layouts/404.html` — 404 page with a link back home.

## Subdirectories & System Boundaries
- [archetypes](./archetypes/README.md) — Content scaffolding templates.
- [assets](./assets/README.md) — CSS and JS pipeline source files.
  - [css](./assets/css/README.md) — Stylesheets (design tokens, layout, page-specific).
  - [js](./assets/js/README.md) — Client-side behavior (theme toggle, mobile nav).
- [content](./content/README.md) — Markdown content pages.
  - [articles](./content/articles/README.md) — Long-form reading notes.
    - [mapreduce](./content/articles/mapreduce/README.md) — Leaf page bundle with images.
  - [books](./content/books/README.md) — Books section landing.
  - [conferences](./content/conferences/README.md) — Conferences section landing.
  - [papers](./content/papers/README.md) — Papers section landing (includes legacy URL aliases).
  - [tags](./content/tags/README.md) — Taxonomy pages.
    - [llm](./content/tags/llm/README.md) — Example tag term page.
- [data](./data/README.md) — YAML data files driving reading lists (papers, books, conferences, reading).
- [layouts](./layouts/README.md) — Hugo templates.
  - [_default](./layouts/_default/README.md) — Base layout shell and fallback templates.
    - [_markup](./layouts/_default/_markup/README.md) — Markdown render hooks.
  - [articles](./layouts/articles/README.md) — Article single and list templates.
  - [books](./layouts/books/README.md) — Books list template.
  - [conferences](./layouts/conferences/README.md) — Conferences list template.
  - [papers](./layouts/papers/README.md) — Papers list template.
  - [partials](./layouts/partials/README.md) — Reusable component partials.
  - [tags](./layouts/tags/README.md) — Taxonomy index and term templates.
- `static/` — Static assets (favicons and profile images). Not a source-code directory; no contract file.

## Global Invariants
- All pages extend `_default/baseof.html`.
- External links render through `external-link.html` (via the link render hook, social partials, and card partials) and carry `rel="noopener noreferrer"`; `relMe` adds `me`.
- Theme switching uses `data-theme="dark"` on `<html>`; a critical inline script in `head.html` sets it before first paint to avoid a flash.
- Build-time remote fetches (Goodreads RSS) are wrapped in `try` and logged with `warnf`; a fetch failure must never fail the build.
- Motion prefers `transform`/`opacity`, but color and background-color transitions also exist; `prefers-reduced-motion` shortens all animation/transition durations to `1ms` and applies a 200ms section fade-in.
- Article URLs resolve through the `[permalinks]` rule, so changing an article folder name changes its URL.
- Remote fetches must be `GET` with `application/*` or `text/*` responses, per `[security.http]`.

## Side Effects
- `layouts/partials/goodreads.html` performs a build-time HTTP GET to `https://www.goodreads.com/review/list_rss/<userId>?shelf=currently-reading&per_page=20` (15s timeout).
- `assets/js/theme.js` writes `localStorage` key `"theme"` and mutates `<html data-theme>` at runtime.
- `assets/js/nav.js` mutates `data-nav-open` and ARIA attributes on `.site-header` at runtime.
- Hugo emits static files to `public/` (ignored by git; see `.gitignore`).

## Verification
- Run: `hugo server` (local, http://localhost:1313/)
- Build: `hugo --minify`
- CI: pull requests run `.github/workflows/build.yml`; pushes to `master`, the weekly `0 0 * * 0` cron, and manual dispatch run `.github/workflows/deploy.yml`.
- Requires Hugo extended **0.165.0+** (CI pins `0.165.0` extended).

## Operations

### Local

```bash
hugo server
```

Open http://localhost:1313/.

### Add a paper

Edit [`data/papers.yaml`](data/papers.yaml). It is a YAML list (`site.Data.papers`). Append an item:

```yaml
- title: Paper title
  authors: Author names
  venue: OSDI
  year: 2006
  topics: [databases]
  url: https://example.com/paper.pdf
  # blurb: optional one-liner
```

`authors`, `venue`, and `year` may be empty. `blurb` is optional.

### Write an article

```bash
hugo new articles/my-notes.md
```

Set `draft: false`, add a title and date. Files live in `content/articles/`. Optional `tags`. For a page bundle (notes plus images), use a folder with `index.md`.

### Add a conference

Edit [`data/conferences.yaml`](data/conferences.yaml). It is a YAML list. Append an item:

```yaml
- title: Conference Name
  year: 2026
  link: https://example.com
  topics: [systems, go]
```

### Add a technical book

Edit [`data/books.yaml`](data/books.yaml). It is a YAML list (`site.Data.books`). Append an item:

```yaml
- title: Book title
  authors: Author name
  source: O'Reilly
  url: https://...
  status: reading          # reading | read
```

`status: reading` shows on the homepage and under **In progress**. `status: read` shows under **Already read**. Goodreads books stay on the homepage shelf and are not listed here.

### Currently reading

The homepage section has two sources:

1. **Manual items** (papers and articles) — edit [`data/reading.yaml`](data/reading.yaml):

   ```yaml
   items:
     - title: "MapReduce: Simplified Data Processing on Large Clusters"
       authors: "Dean and Ghemawat"
       type: paper          # paper | article
       url: https://...
       source: OSDI 2004
   ```

   An empty `items:` list hides the manual group. Technical books come from [`data/books.yaml`](data/books.yaml) (`status: reading`).

2. **Goodreads currently-reading** — fetched at build time from user `190374561`. No client-side JavaScript. If Goodreads is down, the rest of the site still builds.

### Deploy

Push to `master`, or run the **Deploy Hugo site to GitHub Pages** workflow. The Sunday cron rebuild exists so the Goodreads shelf updates without a content change.
