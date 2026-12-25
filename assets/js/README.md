# JavaScript Assets

## Overview
Client-side behavior modules. Loaded deferred in `layouts/_default/baseof.html`.

## Interface
- `theme.js` — Dark/light theme toggle.
  - Functions: `storedMode()`, `systemMode()`, `effectiveMode()`, `persist(value)`, `applyMode(mode)`, `syncModeUI()`, `setMode(mode)`.
  - Listens on `data-theme-toggle` button.
  - Reads/writes `localStorage` key `"theme"`.
  - Listens for `prefers-color-scheme` changes and re-syncs the toggle UI when no stored preference exists.
  - Applies the stored mode on load via `applyMode(storedMode())`.
- `nav.js` — Mobile navigation collapse/expand.
  - Collapses nav only when JS runs (`data-nav` attribute set).
  - Listens on `data-nav-toggle` button.
  - Keyboard: `Escape` closes nav and restores focus to toggle.
  - Clicking a nav link auto-closes the menu.

## Invariants
- Both modules are IIFEs; `baseof.html` loads them with `defer`, so they execute after HTML parsing.
- Missing toggle buttons are silently skipped (`if (!modeBtn) return;` / early return in `nav.js`).
- `theme.js` also runs an inline copy of the stored-mode read in `head.html` before first paint to avoid a theme flash.

## Side Effects
- `theme.js`: writes `localStorage` item `"theme"`; mutates `<html data-theme>`.
- `nav.js`: mutates `data-nav-open` attribute on `.site-header`; updates `aria-expanded` and `aria-label`.

## Verification
- Run: `hugo`
