# Modal — design
Source: Head Office (`docs/design/brand.md`, rules 2, 6 and 7). Built as `Modal` with `ModalHeader`; `Sheet` follows the same rules; checked 6 Dec 2026.

A dialog over the page for one task: a title, what it asks, and its actions.

## Anatomy
1. **Scrim**: `bg-scrim/60` over the whole page.
2. **Panel**: `rounded-md border border-line-strong bg-surface p-5 md:p-8`, no shadow.
3. **Header**: the title (`font-display text-2xl font-bold text-ink`) and the close button (the cross from the square cut set), over a `line` rule.
4. **Body**, scrolling when it is taller than the screen.
5. **Footer** (optional): its actions, the primary on the right.

## States
- arriving: the scrim fades (`backdropFade`) and the panel rises (`dialogRise`); a device asking for less motion sees only the fade.
- focus: held inside the dialog; Escape closes it.

## Variants
- Width by `maxWidthClass`; the sheet slides in from the right with its Close and Open full page buttons.

## Behaviour
- Never a shadow and never a blur behind it: depth is the scrim and the strong line.
