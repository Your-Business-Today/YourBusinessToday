# Billing schedules

Moved from PROJECT.md on 12 Dec 2026, so that every session no longer reads it; PROJECT.md keeps the rules and points here.

## Billing schedules raise their own invoices each morning

A billing schedule in an organisation's books (Accounts) raises its invoice on its day, between 07:00 and 08:00 UK time. The `billing_schedules` watch source does it, knocked by three of Vercel's crons in `vercel.json`, at 06:05, 07:05 and 08:05 UTC. The project is on Vercel's Hobby plan, where a cron runs once a day at most and may fire at any point in its hour, so each knock is a daily expression an hour apart and the door's own 07:00 UK check decides: in winter the 06:05 knock does nothing and the 07:05 knock raises; in summer the 06:05 knock lands after 07:00 BST and raises. The later knocks are the second and third tries of an email that did not go. `.github/workflows/billing-schedules.yml` still knocks at seven minutes past the hour as a further try, with the same `CRON_SECRET`, and never fails its run; GitHub does not keep that schedule on this repository, so nothing relies on it. `vercelCrons.test.ts` holds every cron to a door the site knows, to once a day at most, the billing run to its three knocks and the deploy windows to a knock in every hour.

- **The connector's listing of billing schedules ends with when today's run started**, on a UK clock: the first run of the source from 07:00 UK today, or that it has not started and when it last did, or that it has never run. It reads only the times from the watch run log, never a run's note, which names every organisation.

- **Nothing is raised before 07:00 UK time.** From then, each running schedule whose next invoice date has come raises one invoice a run, in one step of the database (migration 0224): drafted from its lines in the books' numbering, dated today, with the schedule and its period on it, and the next invoice date moved on one period. A schedule several periods behind catches up one period a knock, and one period is never invoiced twice.
- **A schedule that sends by itself** has its invoice issued and emailed at once. A knock cut off half way is finished by the next; an email that did not go is tried on three knocks in all, then named in the run's note for a person to send.
- **A schedule whose customer is archived or has no email raises nothing** and is named in the note.
- **The Accounts connector's run billing schedules action does the same now for one organisation**, for a person who will not wait for the morning run.
