# CSS Assets

## Overview
Stylesheets for the site, following an Apple Design System–inspired visual language. All sheets except `conferences.css` are linked from `layouts/partials/head.html`; `conferences.css` is also loaded inline by `layouts/conferences/list.html` and `layouts/partials/conferences-preview.html`.

## Interface
- `main.css` — Core design tokens, reset, layout, typography, header, footer, and shared components.
  - CSS custom properties (`:root`) for light/dark themes.
  - `data-theme="dark"` attribute switch.
- `home.css` — Hero section and reading section overrides for the homepage.
- `papers.css` — Paper card grid and paper-specific typography.
- `articles.css` — Article card grid and article archive layout.
- `conferences.css` — Conference card layout.
- `tags.css` — Tag index list styling.

## Invariants
- `main.css` must always load first; other sheets may depend on its custom properties.
- Dark mode is toggled via `data-theme="dark"` on `<html>`, not a class on `<body>`.
- Motion prefers `transform`/`opacity` for compositing, but `color`, `background-color`, and `top` transitions also exist (`main.css`, `home.css`, `tags.css`); keep new motion on `transform`/`opacity` where possible.
- `@media (prefers-reduced-motion: reduce)` shortens all animation/transition durations to `1ms` and applies a gentle 200ms `fade-in` to major sections (it does not remove feedback entirely).

## Side Effects
- `prefers-reduced-motion` changes scroll behavior, animation/transition duration, and section fade-in.
- `localStorage` is read by inline script in `head.html` for initial theme flash prevention.

## Verification
- Run: `hugo`
