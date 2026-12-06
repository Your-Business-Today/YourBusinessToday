# Brand

The brand is **Head Office**, chosen by James on 4 Dec 2026 from four directions drawn on YBT's own widgets (https://claude.ai/artifact/QdA1syU67qfNvpUaRDVe2c). His brief: away from the dark look "other people are basically using", towards "where businesses are used to going to do their business things. So sort of like the blandness of Company's House mixed with the professional and cleanness of LinkedIn".

Sources: YBT's theme (`src/app.css`, `@theme`), YBT's motion (`src/lib/client/motion.ts`) and its shared widgets (`src/lib/components/site`, `src/lib/components/workspace`, `src/lib/components/frame`). The Jewel portals keep their own look; this sheet no longer follows theirs.

From Companies House: a solid band across the top, near-square corners, rules instead of shadows, bold plain headings and a focus ring nobody can miss. From LinkedIn: white panels on a quiet grey page and one blue for every link and action. From a set of accounts: figures in a fixed-width face, so columns line up.

## The eight rules

1. **Three fills, by depth, and one band.** The page is `page`. Panels, tables, the side bar and fields are `surface`. A table's header, and a row under the pointer or picked, are `raised`. The top bar and the cell behind the YBT mark are `band`, and nothing else is.
2. **Two rules.** `line` goes round panels and between rows. `line-strong` goes round anything a person types in or presses: fields, checkboxes, secondary buttons, the dialog, a menu.
3. **Four text tones, in order.** `ink` for titles, values, button labels and table headers. `ink-muted` for body copy and table text. `ink-subtle` for labels and captions. `ink-faint` for placeholders and disabled actions. Never an opacity of `ink` for a tone. On the band the tones are `band-ink` and `band-muted`.
4. **One primary action in a view or a dialog, and it is `action`.** Every other action is the outlined secondary button. Links in data are `action` too. `positive` is for done, live, paid and money in, and is never a button. `negative` is for errors, overdue, money out and the destructive action's text, and never fills a button.
5. **Type is sized by role and ranked by weight**, with no capitals and no letter spacing, and nothing under 12px. Figures in tables are `font-figures`.
6. **Corners: `rounded` (4px) on controls and badges, `rounded-md` (6px) on panels and the dialog.** `rounded-full` only for what is round by nature: a radio, a person's initials, a spinner, a dot.
7. **No shadow and no gradient.** Depth is fill and rule. A thing that floats over the page (a menu, the dialog, the sheet) is drawn with `line-strong`, over `scrim` where it takes the page away.
8. **Spacing on the 4px grid.**

## Palette

| Token | Value | Role — use for | Never for |
|---|---|---|---|
| `page` | `#eef1f4` | The canvas behind everything | A panel, a field |
| `surface` | `#ffffff` | Panels, table bodies, the side bar, fields, a menu, the dialog | The page |
| `raised` | `#f4f6f8` | A table's header and foot; a row under the pointer or picked; the picked item in a list | A panel, a button's fill |
| `line` | `#d5dbe1` | The edge of a panel, the rule between rows, the rule under a tab row | A field |
| `line-strong` | `#98a3af` | The edge of a field, a checkbox, a secondary button, a menu, the dialog | A panel |
| `ink` | `#111b26` | Titles, values, button labels, table headers, money | A label or a caption |
| `ink-muted` | `#364250` | Body copy, table text, ghost button labels | A title or a value |
| `ink-subtle` | `#586472` | Labels, captions, a side bar link not picked, the neutral badge | Body copy a user must read to act |
| `ink-faint` | `#6b7682` | Placeholders, disabled actions, a field's hint | Anything a user must read |
| `action` | `#1a5fb4` | The one primary action; links in data; the picked tab's underline; the bar beside the picked side bar link | Decoration, a status |
| `action-ink` | `#ffffff` | The label on `action` | Anything else |
| `band` | `#10294a` | The top bar; the cell behind the YBT mark; the public pages' header | A panel, a button |
| `band-raised` | `#1d3a5f` | Something on the band under the pointer | Off the band |
| `band-ink` | `#ffffff` | The page's heading and the icons on the band | Off the band |
| `band-muted` | `#b4c2d3` | Crumbs, the name beside the mark | Off the band |
| `positive` | `#1b7a4e` | Done, live, paid, money in, a positive delta; the positive badge on `#dff1e7` | An action |
| `caution` | `#7d5700` | Something that needs a look; the warning badge and notice on `#fbefcf` | An error, an action |
| `negative` | `#b3261e` | Errors, overdue, money out, the destructive action's text; the negative badge on `#f9dfdc` | A button's fill, decoration |
| `information` | `#1a5fb4` | A status further along than neutral and not yet done; the information badge on `#e0ebf8` | An action's fill |
| `mark` | `#d6402f` | The full stop in the YBT mark on a light ground; the unread count | A status, an error |
| `mark-on-band` | `#ff6b5e` | The full stop in the YBT mark on the band | Anything else |
| `focus` | `#ffd43b` | The focus ring: `0 0 0 2px focus-gap, 0 0 0 5px focus` round whatever holds the keyboard's focus, drawn for every element in `app.css` | Decoration, a warning |
| `scrim` | `#111b26` | Behind a dialog, a sheet or the phone drawer, at 60% | A fill |
| `daylight`, `etch`, `slate`, `platform` | | The map's pins and the spinner's track, deepened to read on a light ground | Text in the portal |
| `sky`, `lilac`, `teal`, `peach`, `rose` | | A line map's lines and the tax calculator's figure series, the same hues deepened to read on a light ground | A status, an action |
| `map-paper`, `map-ink`, `map-grid` | | The map's own paper | The portal |
| `tube-*` | | The promo film's palette | The portal |
| `google-*` | | The Google sign-in button's mark, as Google requires | Anything else |

**The old names still resolve, and no new code uses them.** `night`, `carriage`, `carriage-raised`, `hairline`, `hairline-strong`, `chalk`, `chalk-muted`, `chalk-subtle`, `chalk-faint`, `signal` and `go` are kept in the theme as other names for `page`, `surface`, `raised`, `line`, `line-strong`, `ink`, `ink-muted`, `ink-subtle`, `ink-faint`, `negative` and `positive`, so every page turned light in one change. A file that is touched moves to the new names; the frame (`src/lib/components/frame`) already has. `go` was both the action and the positive tone: it resolves to `positive`, and a primary action moves to `action`.

**Line map colours.** A line map colours its lines from six tokens only: `sky`, `lilac`, `teal`, `peach`, `rose` and `daylight`. `positive`, `caution` and `negative` are a station's states and are never a line.

## Dark

Head Office is light by default. Its dark variant, *Head Office with the lights off*, was asked for by James on 4 Dec 2026 and first drawn in navy. On 6 Dec 2026 he found that "blue on blue" and asked for "black, or like slightly off black", so the dark fills, rules and text tones are neutral: an off-black page with a small step of depth to `surface` and to `raised`, and no blue in any of them. The colour on a dark page is the brand's own: the blue action, the green positive, the yellow focus ring and the red full stop of the mark. Every role token in `src/app.css` holds both values as `light-dark(light, dark)`, so the band, corners, type and spacing are the same in both and only the colours change. A token is never given a dark value anywhere else.

| Token | Light | Dark |
|---|---|---|
| `page` | `#eef1f4` | `#0b0b0c` |
| `surface` | `#ffffff` | `#141415` |
| `raised` | `#f4f6f8` | `#1d1d1f` |
| `line` | `#d5dbe1` | `#2b2b2e` |
| `line-strong` | `#98a3af` | `#66666c` |
| `ink` | `#111b26` | `#f3f3f4` |
| `ink-muted` | `#364250` | `#c8c8cc` |
| `ink-subtle` | `#586472` | `#a1a1a6` |
| `ink-faint` | `#6b7682` | `#86868c` |
| `action` | `#1a5fb4` | `#6eaaf5` |
| `action-ink` | `#ffffff` | `#0b0b0c` |
| `band` | `#10294a` | `#050506`, the darkest fill on the page |
| `band-raised` | `#1d3a5f` | `#1d1d1f` |
| `band-edge` | the band itself | `#2b2b2e`, the `line` under the band so it parts from the page |
| `band-ink` | `#ffffff` | unchanged |
| `band-muted` | `#b4c2d3` | `#a1a1a6` |
| `positive` on `positive-ground` | `#1b7a4e` on `#dff1e7` | `#4cc38a` on `#0f2b1d` |
| `caution` on `caution-ground` | `#7d5700` on `#fbefcf` | `#e6b450` on `#2e2409` |
| `negative` on `negative-ground` | `#b3261e` on `#f9dfdc` | `#f0766b` on `#351512` |
| `information` on `information-ground` | `#1a5fb4` on `#e0ebf8` | `#6eaaf5` on `#10243b` |
| `mark` | `#d6402f` | `#ff6b5e`, as on the band |
| `focus-gap` | `#111b26` | `#0b0b0c`: the ring is `0 0 0 2px focus-gap, 0 0 0 5px focus` in both |
| `scrim` | `#111b26` | `#000000`, at 60% in both |
| `daylight`, `platform`, `etch`, `slate` | deepened | neutral light tints: `#dcdce0`, `#f3f3f4`, `#b0b0b6`, `#303034` |
| `sky`, `lilac`, `teal`, `peach`, `rose` | deepened | their light tints: `#7cc6ff`, `#b9a8ff`, `#56d1c4`, `#ffab7a`, `#f29bcb` |
| `map-paper`, `map-ink`, `map-grid` | unchanged | unchanged: a map and the whiteboard are paper in both |

The badges are the tone on its ground (`badgeTones.ts`). In both themes `ink`, `ink-muted`, `ink-subtle`, `action`, every badge and the button labels meet 4.5:1 on `page`, `surface` and `raised`, and the focus ring stands out from the page by more than 12:1. `ink-faint` is kept to placeholders and disabled actions, as in the light theme, where it sits near 4.3:1 on `raised`.

Printing is always light, whatever the screen shows.

Code that needs a token as a colour outside CSS (a canvas, a 3D scene) reads it with `themeColourAt` (`src/lib/client/themeColour.ts`), which settles `light-dark()` at the element; `getPropertyValue` would hand back the unsettled pair.

**The toggle.** The account menu at the top right of the portal, and the public pages' menu, end with *Theme*: Light, Dark or Match my device. Light is the theme of anyone who has never chosen. The choice is kept on the device in the `ybt-theme` cookie (`src/lib/theme/themeChoice.ts`), not in the database, so it outlives signing out. The server reads it and writes `data-theme="light"` or `data-theme="dark"` on the root element as the page is sent (`hooks.server.ts`), so a page arrives in its theme with no flash of the other. Match my device writes none, and `color-scheme: light dark` follows the device's `prefers-color-scheme`.

## Type

**Libre Franklin** for every word (`font-sans`, the body default, and `font-display`, kept as a name for titles, buttons, tabs and badges). It is from the Franklin Gothic family of business forms, letterheads and newspapers. **IBM Plex Mono** (`font-figures`) for figures in tables and money in columns. Weight ranks within a size: Regular (400), Medium (500), Semibold (600), Bold (700).

| Class | Size · weight · line | Role |
|---|---|---|
| `font-display text-[1.625rem] font-bold` | 26 · 700 · 32 | A page's title |
| `font-display text-2xl font-bold` | 24 · 700 · 32 | The dialog's title; a headline figure |
| `font-display text-lg font-bold` | 18 · 700 · 28 | A panel's or a section's title |
| `text-base font-medium` | 16 · 500 · 24 | Field values; the organisation's name in its picker |
| `text-sm font-semibold` | 14 · 600 · 20 | Labels, button labels, tabs, table headers, the picked side bar link, the page's heading on the band |
| `text-sm font-medium` | 14 · 500 · 20 | Side bar links |
| `text-sm` | 14 · 400 · 20 | Body copy; table text |
| `font-figures text-sm` | 14 · 400 · 20 | Figures in a table |
| `text-xs font-semibold` | 12 · 600 · 16 | Badges |
| `text-xs font-medium` | 12 · 500 · 16 | Captions, hints, errors under a field |
| `font-display text-4xl`–`text-6xl font-bold` | 36–60 · 700 | The public pages' headlines only, never in the portal |

No `uppercase`, no `tracking-*`, no `text-[…]` size below `text-xs`.

## Spacing

Tailwind's 4px scale. The steps in use and what each is for:

| Step | Use |
|---|---|
| `1` (4) | Between a label and its control; inside a badge vertically (`py-0.5` is 2) |
| `2` (8) | Between buttons; a side bar row's vertical padding |
| `3` (12) | A table cell's vertical padding (a row stands 44 tall); a tab's padding; a field's horizontal padding |
| `4` (16) | A button's and a table cell's horizontal padding; the page gutter on a phone; between fields side by side |
| `6` (24) | A panel's padding; between panels; the page's top and bottom |
| `8` (32) | The dialog's padding; the page gutter from `md`; between groups of fields |

A field stands 40 tall and a button 36 (44 on a phone, a thumb's target). The top bar and the cell behind the mark stand 56.

## Radius · Elevation · Motion

**Radius.** `rounded` (4px): buttons, fields, checkboxes, badges, a side bar row. `rounded-md` (6px): panels, the dialog. `rounded-lg` (8px): a dropdown menu. `rounded-full`: radios, a person's initials, the spinner, a dot. Nothing else is rounded.

**Elevation.** None. A menu, the dialog and the sheet are drawn with `line-strong` on `surface`; the dialog and the sheet sit over `scrim/60`.

**Motion.** The tokens are in `src/lib/client/motion.ts`, every one easing out (`cubicOut`):

| Token | Duration | What it moves |
|---|---|---|
| `backdropFade` | 150 | A scrim fading in and out |
| `dialogRise` | 200, rises 12 | The dialog arriving |
| `sheetSlide` | 240, from 64 right | A sheet over a list |
| `drawerSlide` | 200, from the left | The phone's side bar sliding in as a drawer |
| `menuDrop` | 150, drops 6 | A menu or a picker's list opening |
| `foldOpen` | 200 | A section folding open |
| `rowMove` | 250 | A row moving in a list |
| `tabSwap` | 150 | A tab's pane replacing the last |
| `viewEntrance` | 220, rises 10 | A view replacing the last |
| `pressDown` | 80, to 97% | A button giving under the finger |
| `spinnerTurn` | 700 a turn, linear | The working spinner on a button |
| `progressLine` | after 150, runs over 2400 | The 3px `action` line under the band while a page loads |
| `skeletonBreath` | 1400 a breath | A skeleton standing in for what is loading |
| `noticeArrive` | 200, rises 12 | A notice arriving in the bottom corner |
| `noticeLeave` | 150 | A notice fading as it leaves |
| `tickDraw` | 240 | The tick drawing itself as a button turns to Saved |
| `rowSettle` | 1200 | The `information-ground` tint fading from a row that has just arrived |

The pace is brisk: nothing waits on a movement.

What never animates: a figure changing, a colour flashing (the one tint that fades from a row that has just arrived is allowed), anything bouncing or looping except the spinner and the skeleton.

**Less motion.** A device that asks for less motion (`prefers-reduced-motion`) gets plain fades: every distance in `motion.ts` is nothing there, `app.css` lets only opacity transition, the skeleton stops breathing, the tick and the row's tint appear at once, and the spinner turns three times slower.

## Feedback

James asked on 4 Dec 2026 for YBT to "feel like an experience, a user always informed, if waiting then show spinner", and chose the recommended set (https://claude.ai/artifact/14xCTcezGAvVsK4V6U33C6).

- **Waiting for a page: the progress line.** The side bar's picked link and the crumb move at once; a 3px `action` line runs under the band after 150ms (`NavigationProgressLine`); a move to another page slower than about 320ms shows the page's skeleton (`PageSkeleton`). Nothing covers the app while it loads.
- **Waiting in place: the skeleton**, never a lone spinner. A panel and a table show `Skeleton` and `RecordsTableSkeleton` while they load.
- **Waiting on a button: the spinner and "Saving…"**, with the button disabled.
- **Good news: in place for a save, a notice for the rest.** A save turns its button to the tick and "Saved" for two seconds, with "Saved at 14:02" beside it (`FormTracker.isSaved`, `savedAt`, `SavedAt`). Something that finishes and leaves (sent, created, deleted with Undo) raises a notice (`noticeBoard.announce`), which rises into the bottom corner, says what happened with its status icon, can carry Undo and leaves after five seconds.
- **Bad news is never a notice.** It stays on the form in `negative`: the error summary (`FormErrorNote`) at the top, which takes the keyboard's focus, and the error beside the field.
- **Every list has its states**: loading, nothing yet, nothing matches and could not load, each with its next step (`EmptyState`).

## Icons

One square cut set (`docs/design/widgets/Icons.md`): on the 24 grid, 1.5 stroke, square ends, mitred joins, straight edges wherever the thing is not round, drawn by `LineIcon`. Done, caution, error and information are solid shapes with the mark cut out, drawn by `StatusIcon` in their tones. No page types a character for an icon: arrows, crosses, ticks and warnings come from the set.

## Still to move

The story "YBT looks like a plain, professional business system" is built in six chunks. The brand sheet, the frame, dark mode and the shared widgets are done. Until the others land, these stand as they were, drawn in the new colours through the old names:

- **The signed-in pages**: opacities of `chalk` as tones, corners larger than the brand's, capitalised labels, `signal` filled buttons, typed characters for icons, and forms that do not yet say Saving and Saved.
- **The public pages**: their header is not yet the band, and their accents are still `signal`.
- **Emails and the favicon**: still the dark look.
