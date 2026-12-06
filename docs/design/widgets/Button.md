# Button — design
Source: Head Office (`docs/design/brand.md`, rules 4 and 6) and the experience James chose on 4 Dec 2026 (https://claude.ai/artifact/14xCTcezGAvVsK4V6U33C6: the working and done states). Built as `Button` in `src/lib/components/site`; checked 6 Dec 2026.

Every button. Two sizes and three looks, and that is all.

## Anatomy
1. **Icon** (optional), 16, before the label, from the square cut set.
2. **Label**, or while it works the spinner and "Saving…", or once it has saved the tick and "Saved".

## Tokens
- Small (every in-view action): `h-11 md:h-9 rounded px-4 font-display text-sm font-semibold`: 36 tall, 44 on a phone.
- Large (the public pages' calls to action): `h-12 px-6 font-display text-base font-semibold`.
- Primary: `border-action bg-action text-action-ink`, hover `brightness-110`. One in a view or a dialog's footer, on the right.
- Secondary: `border border-line-strong bg-surface text-ink`, hover `bg-raised`.
- Ghost: `text-ink-muted`, hover `bg-raised text-ink`; for quiet dismissals.
- Destructive: a secondary or ghost button with `text-negative`; hover `border-negative`. Never a `negative` fill.
- Icon button: a square of the same height.

## States
- default: as above.
- hover: as each look says.
- pressed: gives slightly, `scale-[0.97]` for `pressDown` (80ms).
- focus: the yellow focus ring, `0 0 0 2px focus-gap, 0 0 0 5px focus`, from `app.css`.
- disabled: primary `bg-raised text-ink-faint border-line`; secondary and ghost text `ink-faint`; the pointer `not-allowed`.
- working (`isSaving`): the spinner (14, `border-2 border-current`, `spinnerTurn`) and "Saving…" in place of the label; disabled while it works.
- done (`isSaved`): the tick drawing itself (`tickDraw`) and "Saved" for two seconds, announced to a screen reader. `FormTracker` gives `isSaved` and `savedAt`; `SavedAt` beside the button reads "Saved at 14:02".

## Variants
- Small or Large; primary, secondary or ghost; destructive; icon only; a link drawn as a button (`href`).

## Behaviour
- A save answers in place: the button turns to Saved. Something that finishes and leaves (sent, created, deleted) answers with a notice. A failure is the error summary on the form, never a notice and never the button.
- The class strings `primaryButtonClasses`, `confirmButtonClasses`, `quietButtonClasses`, `dangerButtonClasses` and the panel and header button classes are built from the same looks (`classesForButton`), so a view that still uses one draws the same button.

## Exceptions
- `SubmitButton` takes the same states and draws the primary look by default; a view that passes its own classes keeps them until "The signed-in pages" moves it.
