# Icons — design
Source: the experience James chose on 4 Dec 2026 (https://claude.ai/artifact/14xCTcezGAvVsK4V6U33C6, "Square cut, with solid status icons"). Built as `LineIcon` (`lineIcons.ts`, `navigationIcons.ts`, `accountsFolderIcons.ts`, `controlIcons.ts`) and `StatusIcon` (`statusIcons.ts`); checked 6 Dec 2026.

One set of icons, so no page types a character where an icon belongs.

## Line icons
- On the 24 grid, `stroke-width 1.5`, square ends (`stroke-linecap square`), mitred joins (`stroke-linejoin miter`), no fill, in `currentColor`.
- Straight edges wherever the thing is not round: a page, a card, a building, a folder have square corners; a clock, a globe, a person's head stay round.
- The controls are in the set too: `arrowLeft`, `arrowUp`, `arrowDown`, `arrowUpRight`, `chevronRight`, `chevronDown`, `close`, `menu`, `bell`, `plus`, `minus`, `search`.

## Status icons
- Solid shapes with the mark cut out: `done` (a circle with a tick), `caution` (a triangle with a bar and a dot), `error` (an octagon with a cross) and `information` (a circle with an i).
- Coloured by their tone: `positive`, `caution`, `negative`, `information`.

## Behaviour
- Never a typed character as an icon: ←, →, ↗, ✕, ✓ and ⚠ come from the set.
- An icon beside words is `aria-hidden`; an icon alone in a button has the button's `aria-label`.
