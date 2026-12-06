# DashboardPanel — design
Source: Head Office (`docs/design/brand.md`, rules 1, 2 and 6) and the experience James chose on 4 Dec 2026 (the skeleton while loading). Built as `DashboardPanel`; checked 6 Dec 2026.

A container widget: a white panel with a title, its actions, an optional toolbar and its content.

## Anatomy
1. **Header**: the title (`font-display text-lg font-bold text-ink`), an optional count badge, and its actions on the right, over a `line` rule.
2. **Toolbar** (optional), over a `line` rule.
3. **Error** (optional): the error icon and the message in `negative` on `negative-ground`.
4. **Body**, padded or not, scrolling to a height or not.

## Tokens
- Panel: `rounded-md border border-line bg-surface`, no shadow.
- Header and toolbar: `px-6 py-4` and `px-6 py-3`.

## States
- loading: the skeleton (`Skeleton`) breathes in place of the body, never a lone spinner.
- error: as above.
- empty: the body shows `EmptyState`.

## Behaviour
- A content widget sits inside it and draws no box of its own.
