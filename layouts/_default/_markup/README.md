# Markup Render Hooks

## Overview
Hugo [Markdown render hooks](https://gohugo.io/templates/render-hooks/) that override default Goldmark rendering behavior for links.

## Interface
- `render-link.html` — Link render hook.
  - Receives `.Destination`, `.Text`, `.Title`.
  - Delegates to `is-external.html` to detect external URLs.
  - External links: renders via `external-link.html` partial with `target="_blank"` and `rel="noopener noreferrer"`.
  - Internal links: renders standard `<a>` tag.

## Invariants
- All external links must open in a new tab and carry `noopener noreferrer`.
- `.Destination` is passed through `safeURL` before output.

## Side Effects
- None (pure template rendering).

## Verification
- Run: `hugo`
