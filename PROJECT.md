# This project

This repository's own instructions: its conventions, the commands that build and test it, the domain it serves, and any standing tasks or prompts that belong to this project and no other. `CLAUDE.md` loads this file and every session reads it after the kit's rules.

The project-process kit writes this file once and never touches it again, and `CLAUDE.md` is the kit's, replaced whole every time the bootstrap runs, so anything written there is lost. Write here instead. Where this file and the kit disagree about this project, this file wins, except that nothing here lifts the branch rule: the work still happens on a branch and ends as a pull request.

How each part of the site works is in `docs/`; this file keeps the rules every session needs, each with a pointer to its full description.

## Migrations run when their pull request merges

The `run migrations` workflow runs every `migrations/*.sql` file on main that is not yet on the record of applied migrations (`public.applied_migrations`, 0197), in filename order, each in one transaction, and counts every table's rows around the run. CI refuses a migration that drops, renames or empties data, and rehearses every waiting migration on a scratch database before it merges. How the runner, the record, the row counts and the rehearsal work: `docs/migration-runner.md`.

- **A migration that failed has never run, so it is corrected in place** in a new pull request. **A migration that has run is never edited**: its correction is a new file. **A migration on the record is never renamed**: the record goes by name, so a renamed file runs again.
- **No one is at the keyboard when a migration runs**, so it is additive and safe to run twice.
- **The rehearsal proves the SQL, the order and the runner, not live rows or Supabase's permissions.** A migration whose rows matter is still tried by hand on invented rows, and its scratch database never holds production data.
- **Never run the project-process kit's bootstrap here with `--with-migration-run`.** It would replace the runner with the kit's, which neither counts rows nor keeps the record.

## The site stands before its migration runs

A pull request merges by itself when CI passes; Vercel deploys main and the run migrations workflow runs its migration at the same time, so the two race and the new code may run against the old schema for a while — or for good, if the migration fails. So a pull request whose migration adds a table, a column or a relationship ships code that stands without it:

- **Every reader of the new schema on a path every request runs** — a layout load, a hook, the connector's account standing — answers empty when the schema is not there yet: `if (isSchemaNotYetMigrated(error)) return <empty>;` before the `throw`, from `$lib/server/schema/schemaNotYetMigrated`. Readers behind a page of their own may fail until the migration runs; the connector already tells the caller a migration is missing.
- **Writes are not guarded.** A write to a table that does not exist yet fails and says so; it is never quietly dropped.
- **Nothing live code reads is dropped or renamed.** A rename is a new table or column beside the old one, with the rows copied in and the code moved over to it; the old one stays where it is, unread, because CI refuses a migration that drops or renames it.

## A project's staging branch deploys at its window

A project's *Deploy staging to main at* time opens one `DEPLOY: staging to <default>, <date>` pull request a day with auto-merge on, knocked by Vercel's hourly crons in `vercel.json`; *Deploy now* promotes by hand. A task is staged when its pull request merges into `staging`, and live when the promotion's deploy checks pass. How the windows, the knocks and the deploy history work: `docs/deploy-windows.md`.

## Production deploys only from main

Vercel project `ybt` is connected to Your-Business-Today/YourBusinessToday with `main` as its production branch, so every merged pull request deploys production by itself. What is live is always what was merged, with its checks passed.

- **Production is never deployed by hand.** No `vercel --prod`, `vercel deploy --prod` or `vercel promote` of a local build: the CLI ships whatever the local checkout holds and goes around GitHub, its checks and the deploy count.
- **A fix ships by a merged pull request**, however small, and an urgent one is still a pull request that merges at green.
- **A rollback is Vercel's own.** Open the project's Deployments, pick an earlier `main` production deployment and use Instant Rollback, Promote or Redeploy on it; then fix forward with a pull request.
- **A pull request waits on its Vercel preview.** The preview is a required status check on `main`, so auto-merge does not fire while it builds or when it fails.

## A pull request cannot merge with its type check failing

`npm run check` runs inside *Run test suite*, which `staging`'s ruleset requires. **The job `check` in `ci.yml` stays** while a ruleset on `main` names it, or the promotion would wait for a check that never reports: read `gh api repos/Your-Business-Today/YourBusinessToday/rules/branches/main` before removing it.

## The checks before a push

`python3 tools/push_check` runs `scripts/check-before-push.sh`: `npm ci`, then `scripts/checks/ci.sh`, the job *Run test suite*, in about three minutes. How it runs the rehearsal and what a machine cannot check: `docs/checks-before-push.md`.

- **The two change together**: a step added to or taken from `ci.yml` is added to or taken from `scripts/checks/ci.sh` in the same pull request, and a workflow that comes to run on pull requests gets a file of its own name in `scripts/checks`, never in `scripts/migrations`.
- **What the deploy runs is committed before it is checked**, because the migration checks read commits, not the working folder.

## A page is looked at the way a person sees it before its build can merge

*Run test suite* opens every agreed page on a desktop and a phone, on made-up data, and fails on what a person would see at a glance. How it judges and what it reports: `docs/page-checks.md`.

- **A changed page with no agreement cannot merge.** An agreement is a file in `src/lib/tests/pageChecks/agreements/`, listed in `agreedPages.ts`: the route, one line on what it must show, and its visits (`mustShow`, `mustOffer`, and an empty visit with `isEmpty` for a page that lists records). `PAGE_CHECK_SHOWS_REQUESTS=1 scripts/checks/pages.sh` prints what the page asks of the stand-in, which says what to make up.
- **The data is made up.** Never copy a client's data into it.
- **Look at the screenshots in `page-checks/` before saying a page is done**, and put a failing page right on the same task.
- **When `src/app.html` asks for another typeface or weight**, its file is added to `scripts/pages/typefaces/` in the same pull request.

## An action that sends an email says so first

Every connector action whose run can email someone opens its summary with `SENDS EMAIL from <sender>:` (`sendsEmailFrom`), and `emailSendingActions.test.ts` fails on an action that reaches the sender unlabelled. An action that reaches it but never emails anyone outside YBT is declared in `emailSendingDeclarations.ts` with why; a new sender is added to `emailSenders`, and one that sends from the person's own Claude also to `sendersInTheirClaude`.

## Nothing in the code deletes a client's data

When a client's service ends, the end-of-service confirmation and the exit steps run on the dates it gave, but the final export and the deletion are always a person's: a deletion is recorded only after the final export and on or after the deletion date. How it works: `docs/service-ending.md`.

## Long outside work runs in the background, never inside a person's request

A button or connector call whose work waits on an outside service or takes minutes starts it as its own run through the watch door (`startBackgroundRun`, in `src/lib/server/backgroundRuns/`) and answers at once; a run already going is said, and nothing new starts. How: `docs/background-runs.md`.

## Where the rest is described

- A company's own address on mail.yourbusiness.today, its Inbox, how its mail is triaged and what leaves from it: `docs/company-mail.md`.
- Billing schedules raising their invoices each morning: `docs/billing-schedules.md`.
- The connector's self-check after every production deploy: `docs/connector-self-check.md`.
- YBT Weekly, written over the connector and sent by YBT: `docs/ybt-weekly.md`.
- Agent skills and their recorded runs: `docs/agent-skills.md`.
- Project types, such as customer portal, and the reference project of each: `docs/project-types.md`.
- A business that opens itself from the Connect your Claude page, and how it is held to its own business: `docs/self-declared-businesses.md`.
- A lead that never signs: its No, the certificate of deletion and the Delete a person presses: `docs/leads-that-never-sign.md`.
- DDB, the transcripts of the Juno live streams a code-review agent will learn from, on the admin pages and the connector: `docs/ddb.md`.
