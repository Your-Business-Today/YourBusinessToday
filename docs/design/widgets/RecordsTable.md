# RecordsTable — design
Source: Head Office (`docs/design/brand.md`, rules 1, 3 and 5: the header on `raised`, figures in `font-figures`) and the experience James chose on 4 Dec 2026 (skeleton rows while loading, the empty state). Built as `RecordsTable` with `RecordsTableHead`, `RecordsCell` and `RecordsTableSkeleton`; checked 6 Dec 2026.

A content widget: a table of records, drawn without a box of its own.

## Anatomy
1. **Header row**: `bg-raised text-sm font-semibold text-ink`, a `line-strong` rule under it, sticky; a sortable header carries the arrow from the square cut set.
2. **Rows**: `bg-surface`, a `line` rule between them, 44 tall (40 when dense).
3. **Cells**: text `ink-muted`; a link `font-medium text-action`; a figure `font-figures text-ink`, right aligned, `tabular-nums`, so columns line up; negative and positive figures in their tones.
4. **Totals** (optional): `bg-raised font-semibold text-ink` over a `line-strong` rule.

## States
- hover: a row that opens something turns `raised`.
- picked: `raised`; the checkbox is `accent-action`.
- loading: four skeleton rows breathe in the table's own columns, never a lone spinner.
- empty: `EmptyState` with the table's empty message.
- focus: the yellow focus ring on a row's link or checkbox.

## Behaviour
- On a phone, `isCardsOnPhone` shows each row as a card with its column names beside the values.
