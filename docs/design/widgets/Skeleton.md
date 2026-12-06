# Skeleton — design
Source: the experience James chose on 4 Dec 2026 (https://claude.ai/artifact/14xCTcezGAvVsK4V6U33C6, "Waiting for a page"). Built as `Skeleton` (lines in a panel), `RecordsTableSkeleton` (rows in a table's own columns) and `PageSkeleton` (a page's shape while it loads); checked 6 Dec 2026.

The shape of what is coming, shown while it loads, in place of a lone spinner.

## Anatomy
1. **Bars**: `h-3.5 rounded bg-raised`, at varied widths so they read as text.
2. **Blocks** (the page's form): the title bar, four tiles and a panel of lines.

## States
- breathing: the opacity eases between 1 and 0.55 every 1.4s (`skeletonBreath`); a device asking for less motion sees it still.

## Behaviour
- A panel or a table shows its skeleton while `isLoading`.
- A move to another page shows the progress line under the band after 150ms, and the page skeleton in place of the old page after about 320ms. A move within the same page (a filter, a tab) keeps the page and shows only the line.
- Announced as "Loading" (`role="status"`).
