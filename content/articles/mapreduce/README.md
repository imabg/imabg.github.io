# MapReduce Article Bundle

## Overview
Content bundle for the MapReduce article (`content/articles/mapreduce/index.md`) with supporting static assets.

## Interface
- `index.md` — Single article content file; rendered by the articles single template.
- Supporting PNG images:
  - `mapreduce-combiner.png`
  - `mapreduce-execution.png`
  - `mapreduce-master.png`
  - `mapreduce-skip-records.png`

## Invariants
- Image references in `index.md` must use relative paths (e.g. `./mapreduce-execution.png`) because this is a [page bundle](https://gohugo.io/content-management/page-bundles/).
- `index.md` must remain a leaf bundle (no `_index.md` here).

## Side Effects
- Asset publishing: PNGs are copied to `public/` during `hugo` build.

## Verification
- Run: `hugo`
