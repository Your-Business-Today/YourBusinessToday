# PortalFrame — design
Brand: Head Office (`docs/design/brand.md`), chosen by James on 4 Dec 2026; the tokens below are its, and the anatomy and behaviour are as they were.

Source: the Jewel Bespoke Build portal's frame, read only in `Your-Business-Today/jewel-portal` (`jpms/Layout/MainLayout.razor`, `NavigationDrawer.razor`, `SideNav*.razor`, `SideNavProjectPicker.razor`, `jpms/Styles/app.tailwind.css`), and James's portal journey of 10 Nov 2026; read 10 Nov 2026. Read from code: values are the Jewel portal's classes, mapped to YBT's tokens.

The frame every signed-in person sees round every page: the side bar, the top bar and the page. It is a container widget: it draws the side bar's and the top bar's boxes and nothing inside the page. The next task ("Everyone signed in sees one portal") builds it.

## Anatomy
- **Side bar**, fixed down the left, top to bottom:
  1. **The mark**: the YBT wordmark (`BrandWordmark`, its full stop in `signal`) and "Your Business Today", linking home; beside it the collapse button.
  2. **Organisation picker**: as wide as the side bar. Shows the picked organisation; opens a list of the person's organisations.
  3. **Navigation**, which scrolls: the picked organisation's Overview, then its folders (Work, Sales, Accounts, Knowledge), each opening and closing over its pages, then the links that stand alone.
  4. **Who is signed in**: their initials (`PersonInitials`) and name, and Sign out.
- **Top bar**, across the top of the page and staying there: on a phone the menu button, then the trail on the left; the bell (`NotificationsBell`) on the right.
- **The trail** says where the page is: the picked organisation (a link to its first page), then the section. On a project's page the section is a link too, and the trail ends with the **project switcher**: the project's name with a selector mark, opening a list of the organisation's projects. On a phone only the trail's last part shows.
- **The page**, under the top bar, with the page gutter.
- **On a phone**, the side bar is a drawer over a scrim.

## Tokens
- Side bar: `bg-surface`, `border-r border-line`; `w-64` (256); padding `px-4 pb-6`, `gap-6` between the mark, the pickers and the navigation.
- The mark's cell: across the top of the side bar, edge to edge, `h-14 bg-band`, as tall as the top bar so the band runs unbroken across the screen. The wordmark is `BrandWordmark` with `isOnBand` (letters `band-ink`, full stop `mark-on-band`); "Your Business Today" beside it is `text-sm font-medium text-band-muted`.
- Picker toggle (the organisation, as a field): `w-full rounded border border-line-strong bg-surface px-3 py-2`, hover `border-ink`; the picked name `text-sm font-semibold text-ink` truncated, a caption above it `text-xs text-ink-subtle`; the selector mark (up and down) 16, `text-ink-faint`.
- Picker toggle (the project, as a crumb on the band): no border and no fill, `rounded px-1.5 py-1.5`, hover `bg-band-raised`; the name `font-display text-sm font-semibold text-band-ink` truncated; the selector mark `text-band-muted`; its caption is for screen readers only. Its list is `w-72`, from the toggle's left edge.
- Picker list: `rounded-lg border border-line-strong bg-surface`, as wide as its toggle, `max-h-80` scrolling; an item `px-3 py-2 text-sm text-ink-muted`, hover `text-ink bg-raised`; the picked item `bg-raised text-ink font-semibold`.
- Navigation link: `flex items-center gap-3 rounded border-l-[3px] border-transparent px-3 py-3.5 md:py-2 text-sm font-medium text-ink-subtle`, icon 16; hover `text-ink bg-raised`; the current page `border-action bg-page text-ink font-semibold`.
- Folder: a row the size and type of a link, its name on the left and its chevron (16) on the right (`justify-between`); `text-ink-subtle`, and `text-ink` while it holds the current page. Its pages sit under it, inset along a guide: `ml-3 border-l border-line pl-2`, `gap-1`. A folder is never smaller or fainter than the pages it holds.
- Who is signed in: `border-t border-line pt-4`, name `text-sm font-medium text-ink-subtle`.
- Top bar: `sticky top-0 z-30 h-14` (56), `bg-band text-band-ink`, solid, with no rule under it; `px-4 sm:px-6` so the trail starts where the page's title does. Its icons (the menu button, the bell, the sent mail, the account menu) take the bar's colour at 80%, and 100% under the pointer; the bell's unread count is `bg-mark text-action-ink`.
- Trail: `font-display text-sm`, `gap-2`; a crumb and the separator `/` in `text-band-muted`, a crumb `text-band-ink` on hover; the page's own heading `font-semibold text-band-ink` truncated.
- The account menu's list: `rounded-lg border border-line-strong bg-surface text-ink`, no shadow.
- Page: offset `md:pl-64`; gutter `px-4 md:px-8`, `py-6`.
- Drawer (below `md`): `w-72 max-w-[85vw]`, `bg-surface border-r border-line`, `fixed inset-y-0 left-0 z-40`; scrim `fixed inset-0 z-40 bg-scrim/60`; its X sits on the mark's cell, `text-band-muted`, `band-ink` on hover; padded for the phone's home bar (`env(safe-area-inset-bottom)`).

## States
- default: expanded side bar from `md` up; drawer closed below `md`.
- hover: link and picker item take `raised`; the field toggle's border to `ink`; the crumb toggle takes `band-raised`.
- active/selected: the current page's link `ink` semibold on `page`, with a bar of `action` down its left edge; the picked organisation and project shown in their toggles and marked in their lists (`aria-selected`).
- collapsed: the rail shows icons alone, each named by its title on hover; the pickers show the organisation's initials and the project's reference.
- disabled: a link the person cannot open is `ink-faint` and does nothing.
- loading: the pickers keep the last pick shown while the lists load.
- empty: an organisation with no project shows "No projects yet" in the project toggle, `band-muted`; a person with one organisation still sees the organisation picker, holding one.
- error: not shown.

## Variants
- Expanded (256) or rail (64), the person's choice, remembered.
- Phone drawer: the same side bar, labelled, over the scrim.

## Behaviour
- The organisation picker defaults to the organisation last picked, else the first, and the pick is remembered for the person. Picking an organisation opens its Projects page.
- The project switcher lists the picked organisation's projects, and the open one even when it sits elsewhere. Switching keeps the same tab, and lands on the board from a task or a goal.
- The drawer opens from the top bar's menu button, slides in from the left (`drawerSlide`, 200), takes the keyboard's focus, and closes on a pick, on its X, on a press on the scrim and on Back.
- A picker's list opens with `menuDrop`, closes on a pick, on Escape and on a press outside, without swallowing that press.
- Every row is 44px tall on a phone (`py-3.5`), a thumb's target.

## Exceptions
- The project picker left the side bar for the top bar's trail, and the heading became the trail (James, 11 Nov 2026): the side bar is the organisation's, and a project is switched where its page says which project it is. A project's own pages are the tabs at the foot of its page header, not side bar links.
- An organisation's pages are side bar links and never tabs at the foot of a page header (James, 12 Nov 2026): what the side bar lists, a tab does not list again. Its Domain is a page under Knowledge, beside Your Business Brain that keeps it, and is listed only where the brain's page is.

## Unmapped
- The Jewel portal shows the project's reference in a monospaced font; YBT has no monospaced token, so the caption is `text-xs text-chalk-subtle` in Inter.
- The Jewel portal's side bar is 240 in its design and 256 in its code; the code's 256 is taken.
