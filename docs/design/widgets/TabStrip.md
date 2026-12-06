# TabStrip — design
Source: Head Office (`docs/design/brand.md`, the picked tab's underline in `action`). Built as `TabStrip`; checked 6 Dec 2026.

The tabs across the top of a record's view.

## Anatomy
1. **Tab**: its label and an optional count badge.
2. **Underline** under the picked tab.
3. **Divider** (optional) before a tab set apart.
4. **Rule** under the row.

## Tokens
- Tab: `px-3 py-3 md:py-2 font-display text-sm font-semibold`.
- Picked: `border-b-2 border-action text-ink`.
- Not picked: `text-ink-subtle`, hover `text-ink`.
- Rule: `border-b border-line`; divider `bg-line-strong`.

## States
- focus: the yellow focus ring.
- picked: as above, scrolled into view on a phone.

## Behaviour
- A tab that is a page is a link with `aria-current="page"`; a tab within the page is a button with `role="tab"`.
