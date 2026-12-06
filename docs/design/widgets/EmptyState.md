# EmptyState — design
Source: the experience James chose on 4 Dec 2026 (https://claude.ai/artifact/14xCTcezGAvVsK4V6U33C6, every list's states). Built as `EmptyState`; checked 6 Dec 2026.

What a list says when it has nothing to show, and the next step. A content widget: it draws no box.

## Anatomy
1. **Icon**, 32: the list icon for nothing yet, the search glass for nothing matches (`ink-subtle`), the solid error icon in `negative` for could not load.
2. **Title** (`font-display text-lg font-bold text-ink`): "Nothing matches", "This could not load", or the view's own.
3. **Sentence** (`text-sm text-ink-muted`).
4. **Next step**: the view's action, or Try again for could not load.

## Variants
- `nothingYet` (the default), `nothingMatches` and `couldNotLoad`.

## Behaviour
- Could not load offers Try again, which loads the page's data again, unless the view gives its own step.
