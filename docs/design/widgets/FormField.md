# FormField — design
Source: Head Office (`docs/design/brand.md`, rules 2, 3 and 5; the 40 tall field). Built as `FormField`; checked 6 Dec 2026.

A label, the control a person types in or picks from, and a hint or an error under it.

## Anatomy
1. **Label**, with ` *` when the control is required.
2. **Control**: an input, a select or a textarea.
3. **Hint** or **error** under it.

## Tokens
- Label: `text-sm font-semibold text-ink-subtle`.
- Control: `border border-line-strong rounded bg-surface px-3 text-base text-ink`; an input or a select stands 40 tall.
- Placeholder: `ink-faint`.
- Hint: `text-xs font-medium text-ink-faint`.
- Error: `text-xs font-medium text-negative`, and the control's line turns `negative`.

## States
- focus: the yellow focus ring round the control; the line keeps its colour.
- disabled: the value in `ink-faint`.
- error: as above. A form's failed send also shows the error summary (`FormErrorNote`) at its top, in `negative`, which takes the keyboard's focus.

## Behaviour
- The limits a person can break are on the control (`required`, `maxlength`, `min`, `max`, `step`, `pattern`) and mirror the service's own checks.
- `inputClasses` and `selectClasses` in `formStyles.ts` draw the same control for a field written outside `FormField`.
