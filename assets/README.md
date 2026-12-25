# Assets

## Overview
Static asset pipeline source files. Hugo processes these through its [asset pipeline](https://gohugo.io/hugo-pipes/introduction/) (fingerprinting, minification in production).

## Interface
- [CSS Assets](./css/README.md) — Stylesheets loaded by `head.html`.
- [JavaScript Assets](./js/README.md) — Client-side behavior modules loaded by `baseof.html`.

## Invariants
- All CSS and JS files are referenced via `resources.Get` so Hugo can fingerprint them in production.
- Asset filenames are stable; templates reference them by path under `assets/`.

## Side Effects
- Processed assets are emitted to `public/` with hashed filenames in production.

## Verification
- Run: `hugo`
