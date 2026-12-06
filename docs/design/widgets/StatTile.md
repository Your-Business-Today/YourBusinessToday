# StatTile — design
Source: Head Office (`docs/design/brand.md`, rules 3, 5 and 6: no capitals, figures in `font-figures`). Built as `StatTile`; checked 6 Dec 2026.

One headline figure with what it is.

## Anatomy
1. **Label**: `text-sm font-semibold text-ink-subtle`, sentence case, never in capitals or spaced.
2. **Figure**: `font-figures text-2xl font-medium text-ink`; `positive` or `negative` when the figure is good or bad news.
3. **Caption** (optional): `text-xs font-medium text-ink-subtle`.

## Tokens
- Tile: `rounded-md border border-line bg-surface px-4 py-3`.

## Behaviour
- A figure never animates as it changes.
