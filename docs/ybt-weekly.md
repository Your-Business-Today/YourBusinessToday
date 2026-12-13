# YBT Weekly

Moved from PROJECT.md on 12 Dec 2026, so that every session no longer reads it; PROJECT.md keeps the rules and points here.

## YBT Weekly is written over the connector and sent by YBT itself

YBT Weekly's mailing list is `newsletter_sign_ups` (0260, 0309): each address keeps the words it agreed to, where it signed up, its own unsubscribe token and when it left. The sign-up on the footer and `/newsletter` writes it; `/newsletter/unsubscribe/<token>` takes someone off, by its button or by a mail client's one-click post (every issue carries `List-Unsubscribe` and `List-Unsubscribe-Post`). Since 3 Dec 2026, on James's choice, nothing is handed to beehiiv any more.

- **The newsletter skill is `src/lib/server/newsletter/newsletterSkill.ts`**: the message, the sources, the shape of an issue, the voice and the steps. The connector serves it as `read_newsletter_skill`, as the guidance of `draft_newsletter_issue`, and through the `/ybt-newsletter` command, so it reaches every Claude on every licence. Change how issues are written there and nowhere else.
- **An issue goes draft, approved, sent.** `draft_newsletter_issue` keeps and rewrites it, `read_newsletter_issue` shows it with the email page it becomes, `approve_newsletter_issue` (administrators) approves it, `send_newsletter_test` sends one copy to one address, and `send_newsletter_issue` (administrators) sends it to the list, forty addresses a run, carried on by running it again. `newsletter_sendings` keeps one row per address an issue went to, so nobody gets an issue twice. Rewriting an approved issue puts it back to draft; once sending has started its words are fixed.
- **Emails go through Resend** from the site's own sender, paced under Resend's rate, so a run ends well inside the site's time limit.
