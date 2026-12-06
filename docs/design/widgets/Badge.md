# Badge — design
Source: Head Office (`docs/design/brand.md`, the palette's tone and ground pairs). Built as `Badge` with its tones in `badgeTones.ts`; checked 6 Dec 2026.

A status, a count or a small qualifier ("Draft", "Overdue", "3"). One shape everywhere, coloured only by its tone: a view maps its status to a tone and never picks a colour.

## Anatomy
1. **Dot** (optional), 6, before the label.
2. **Label**.
3. **Chevron** (only when it opens something), from the square cut set.

## Tokens
- Shape: `inline-flex items-center gap-1 rounded px-2 py-0.5 font-display text-xs font-semibold whitespace-nowrap`: a tint with 4px corners.
- Positive (done, live, paid): `bg-positive-ground text-positive`.
- Warning (needs a look): `bg-caution-ground text-caution`.
- Negative (failed, overdue, on hold): `bg-negative-ground text-negative`.
- Progress (further along, not yet done): `bg-information-ground text-information`.
- Neutral (and counts): `bg-raised text-ink-subtle`.
- Not started: the neutral drawn as an outline, `border border-line bg-surface text-ink-subtle`.

Every tone is a theme token with its ground, so the dark theme redefines each in one place.

## States
- default: as its tone.
- hover: only a badge that opens something, `text-ink`.

## Variants
- With or without a dot; read only or opening (`onOpen`).

## Behaviour
- Never a button's fill, never animated, never in capitals.
