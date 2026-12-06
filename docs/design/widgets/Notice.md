# Notice — design
Source: the experience James chose on 4 Dec 2026 (https://claude.ai/artifact/14xCTcezGAvVsK4V6U33C6, "Good news: a notice"). Built as `Notice` and `NoticeTray`, fed by `noticeBoard` (`src/lib/client/notices.svelte.ts`); checked 6 Dec 2026.

Good news about something that finished and left: sent, created, deleted with Undo. A save answers in place on its button instead, and bad news is never a notice: it stays on the form as the error summary.

## Anatomy
1. **Status icon**: the solid done icon in `positive`, or information in `information`.
2. **Message**: what happened, in words ("Invoice 1042 sent to Acme").
3. **Undo** (optional): `font-semibold text-action`.
4. **Dismiss**: the cross from the square cut set.

## Tokens
- Notice: `rounded-md border border-line-strong bg-surface px-4 py-3 text-sm text-ink`, at most 384 wide, no shadow.
- Tray: fixed to the bottom right corner, 16 from the edges; full width less the gutter on a phone.

## States
- arriving: rises 12 into the corner (`noticeArrive`, 200ms); a device asking for less motion sees a fade.
- leaving: after five seconds, or when dismissed or undone, it fades (`noticeLeave`, 150ms).

## Behaviour
- Announced politely to a screen reader (`role="status"`, `aria-live="polite"` on the tray).
- Raised with `noticeBoard.announce({ message, tone, onUndo })`; several stack, newest at the bottom.
