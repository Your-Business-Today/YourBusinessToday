---
name: project-setup
description: Set up a new project by its type — decide first whether it is a business portal (a customer portal, Blazor on Azure, made from the live portals of the type) or a high volume SaaS (SvelteKit, Tailwind and TypeScript on Vercel and Supabase), then carry out that type's setup rather than inventing one. For a SaaS, the kit's setup-saas.sh carries out every stage in the order that works, as one block a person pastes on their Mac. They are told first everything to have ready, the run asks for all of it on its first screen, writes one complete message each for whoever holds the domain and whoever does Google, and each person's step is a task in Your Business Today. Use when the person says "Set up the project", "set up a new project", "add the project process" to a repository with no site in it yet, "set up Supabase and Vercel", or names a domain and asks for a new site to be made ready. Not for a repository that already runs: the bootstrap alone refreshes the kit there.
---

# Setting up a new project

A new project is set up the way the others were, never a way thought up for it. The person has set this up before and does not want to again: every step below is done by Claude or by the kit's script, and a person is asked only for what only they hold (a key, a yes to a cost, a record at their registrar, Google's console), all of it named before the first command and asked for once.

## Before anything: the rules this skill exists for

The first four were broken on the day Your Boat Today was set up (22/11/2026), and each cost the person an afternoon.

1. **"The project process" is this kit.** *Add the project process* means run its bootstrap and follow its `CLAUDE.md`. It never means write a process: no `CLAUDE.md` of your own, no workflow of your own, no checklist of your own. Where the kit does not cover something, read how the reference project does it (section 3) and copy that.
2. **One Supabase project for one app.** Never a second one for staging, previews or tests, and never offered as a choice. None of the person's projects has two.
3. **The work is tasked in Your Business Today.** Goals and user stories on the project there, never GitHub issues or milestones.
4. **Say what exists only after reading it.** A run that was stopped, or a machine that went offline, may have created the thing before it stopped. Before saying *nothing was created*, and before creating anything, list what is there (`supabase projects list`, the Vercel project's variables, `gh secret list`) and report what the list says. A session once told the person an interrupted run had created nothing; it had created the Supabase project.

The next four were broken on the day mcp3d.pro was set up (20/12/2026), which took three and a half hours and should have taken one. Almost none of that time was the work: it went on a person being asked for one more thing, sent one more command, or left to pass on one more piece of somebody else's job.

5. **Nothing a person is asked for is a surprise.** Before the first command they get one message that says everything to have ready, each thing with the page it comes from, what is paid and its price, and who else has a step (section 3.5). The run then asks for all of it on its first screen, before it changes anything. On the day a person was sent to run a command and only then asked for a Resend key (James: "getting me to run things but not getting me to say prepare by getting the resend key"), and was asked for the same key again by each later run.
6. **What is handed over is whole, every time.** A reply that needs something run holds the whole block, never *the command from before* and never a flag to add to one. A message for somebody else is the one the run wrote, complete, passed on as it stands: never a summary of it, a line of it, or a second message that only makes sense beside the first (James, of one he was given to pass on: "how is that a detailed useful message to jeremy?"). A step on a website comes with the link to that exact page.
7. **Each person's step is a task in Your Business Today from the first minutes** (section 3.9), holding the whole of what they need, so nobody's part reaches them in pieces through a chat (James: "it should have been through YBT too").
8. **A person's keys are their own business.** Say where a key comes from, that the run asks for it once, and that it is then kept in that Mac's keychain. Never tell anyone to store, rotate or delete a copy of a key (James: "what i do with copies of keys is not your concern").

## 1. Decide the type first

Every project is one of two types, and the type decides the stack, the hosting and the steps. Decide it before the bootstrap runs and before any file is written.

| | Business portal | High volume SaaS |
| --- | --- | --- |
| What it is | A company's own back office: its staff, its jobs, its registers | A product anyone can sign up to, built for many users |
| Stack | Blazor and .NET, made from the live customer portals | SvelteKit, Tailwind and TypeScript |
| Hosting | Azure, with Azure SQL | Vercel, with one Supabase project |
| Bootstrap | `--type portal` | `--type saas` |
| Carry on at | section 2 | section 3 |

Where the person has said which it is, in these words or plainly meaning them (*a portal for the company*, *a SaaS*, *on Vercel and Supabase*), take it. Where they have not, ask once, with both rows in the kit's words, and wait: the type is the one thing here that is theirs to choose. Never infer it from an old repository they pointed at, and never pick a third stack (Next.js, pnpm, a different host) because it is familiar.

Write the type as the first line under *How it is built* in the repository's `PROJECT.md`, so no later session asks again.

## 2. A business portal

A portal is stamped from the reference portal of its type, never from a template repository. Your Business Today's *Create a customer portal* (`/ybt-new-portal`, `read_agent_skill` with `create_customer_portal`) is the process: it names the reference and the live portals (`list_project_types`), and the kit carries the tools. Run this kit's bootstrap with `--type portal` in the new repository, fill in the `tools/portals/portal.json` it writes (the portal's name, repository, folders and words, as another portal's holds them), clone the reference beside it, and stamp: `python3 -m tools.portals new --into . --reference <reference portal>`, then `python3 -m tools.portals seed --into .` after its first migration. The new portal starts with the skills feature and no skills. Then follow *A fault in what a project's type shares is fixed on every product of the type* in `CLAUDE.md`. Nothing in section 3 applies.

## 3. A high volume SaaS

The reference project is `Your-Business-Today/carp-mania`. Read its `PROJECT.md`, `SETUP.md`, `package.json`, `svelte.config.js` and `src/lib` before writing anything, and lay the new repository out the same way. Your Boat Today (`Your-Business-Today/YourBoatToday`) is the second example, and the newest.

### 3.1 The route: one block, pasted by a person

The setup changes settings at Supabase, Vercel, Resend and GitHub, and it needs three things only a person has: keys that their owner types, a yes to a cost, and a Terminal window that stays open while other people do their part. So there is one route, from every kind of session: **a person pastes one block into Terminal on their Mac, from the repository's folder, and the kit's `setup-saas.sh` does every step** (section 3.5). A cloud session reaches none of those services by itself (its GitHub access cannot change repository settings or secrets), and Claude does not run the block for the person even where it works on their Mac: the run asks for keys their owner types, takes a yes to a cost, and waits in its window for as long as the DNS takes.

What Claude does around the block depends on where it works:

- **On the Mac** (a session started in Claude Desktop there, or a cloud thread linked to it by Remote Control), Claude does the reading. Before the block: are the command lines signed in (`gh auth status`, `npx vercel@68 whoami`), and does the keychain already hold a key from an earlier setup, by name and never by value (`security find-generic-password -a setup-saas -s setup-saas-supabase-access-token >/dev/null 2>&1 && echo held`, and the same for `setup-saas-resend-full-access-key`), so that the opening message asks for nothing the Mac has. After it: the two messages the run saves (section 3.7), and the readback, which Claude runs itself (section 3.11).
- **From a project thread**, Claude reads nothing on the Mac. The person pastes back what the run put on the clipboard, and later what it read back, each once.
- **The connectors.** The Vercel and Supabase connectors read what exists from any session, and do little more (section 3.10). They are an account's setting, so they are connected once on each licence, and one connected after a thread began is not in that thread.

Do not write the person a checklist of dashboard steps instead, and never hand the setup over a step at a time. A list of steps for them to click through is the outcome this skill is here to prevent (James, 2/12/2026: "this should have all been in the npx command").

### 3.2 The repository

1. SvelteKit 2 with Svelte 5, TypeScript and Tailwind 4, with npm on Node 22, and `@sveltejs/adapter-vercel`. Routes in `src/routes`, components in `src/lib/components`, the Supabase clients in `src/lib/supabase`, the server's commands, queries and gates in `src/lib/server`, and the sign-in return at `src/routes/auth/callback`. Where the app has a Claude connector, its tools and actions are in `src/lib/server/mcp` and its endpoint is `src/routes/mcp`, because those are the folders the kit's rules read the connector from: a connector built anywhere else is one the audit cannot see (mcp3d.pro's, built in `src/lib/server/connector`, was read as having no write doors and no tools on 21/12/2026).
2. `.env.example` names `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY`. `SUPABASE_SERVICE_ROLE_KEY` is read by the server alone and is never given a `PUBLIC_` prefix.
3. Run the bootstrap: `bash bootstrap.sh --type saas`. It installs the kit on the `sveltekit` stack with the workflow that runs migrations. A new project has a `staging` branch from its first day unless the person says otherwise: `setup-saas.sh` makes it (its `staging` stage, once the default branch has passed its check), and the bootstrap is run again once it exists, on a branch, so the promotion workflow is installed. A project already running without one is left as it is.
4. Migrations are `supabase/migrations/0001_tables.sql`, `0002_policies.sql` and so on. Every table has row level security turned on, and its policies written, in the migrations that make it. They run themselves on a merge, through the repository secret `SUPABASE_DB_URL` (section 3.5); nobody runs one by hand, and none is merged before that secret exists (section 3.4).
5. Make `scripts/check-before-push.sh` run what the required check runs: the audit's tests, `npm ci`, `npm run check` and `npm run build`. The organisation's ruleset requires a check named exactly **Run test suite** on every pull request, and the kit's workflow reports it; a job under any other name leaves every pull request unable to merge.
6. Write `PROJECT.md`: what the product is, the type, how it is built, the one database, where it is hosted and the domain.
7. All of it on a branch, as a pull request that merges at green, as `CLAUDE.md` says.

### 3.3 Your Business Today

On the project there (`update_project_details`): the repository's address, its default branch and the live address. The product's plan is raised as goals with user stories under them, each story with the chunks it will be built in as its subtasks, read back to the person once before it is created. This setup is itself a task on the project, and its work log is where the facts in section 3.11 are written. Each person's step in it is a task of its own, raised now and not at the end (section 3.9).

### 3.4 The order that works

Entwined's setup (2/12/2026) took a day that should have been an hour, and nearly all of it was order: steps handed over before the thing they needed existed. mcp3d.pro's (20/12/2026) showed the other half: what other people do has to be in their hands within minutes of the paste, and what they send back is asked for last, so that nothing in the middle waits on them. So the order is fixed, and nothing is merged into the default branch until stage 4 has run:

1. The Vercel project, with the apex and `www` domains on it.
2. The one Supabase project, its password in the keychain first.
3. The Supabase keys on Vercel. A build without `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY` fails, and every merge before them is a failed deployment.
4. The repository secret `SUPABASE_DB_URL`. Every merge before it is a red `run migrations` run and a `FIX: run migrations failed` task raised for nothing, and a migration merged before it never runs by itself afterwards.
5. The email domain at Resend, made now only so that its records are known.
6. **Every DNS record, as one message**, to whoever holds the domain, the sign-in domain's proof among them: the paid add-on was agreed on the first screen and the sign-in domain is asked for first, so that its proof is known. **The message for whoever does Google is written beside it**, so both people have the whole of their part within minutes. DNS is the slow step and someone else's, so it is asked for once and early, never a record at a time, and the script watches the records itself until they are right.
7. The sign-in settings.
8. Sending email, once the records answer.
9. The custom sign-in domain, which the script checks and switches on by itself (section 3.8).
10. The OAuth server, where the app has a Claude connector.
11. The `staging` branch. The organisation's ruleset lets it be made only from a default branch that has passed *Run test suite*, so it comes late, and where nothing has been merged yet the same block makes it after the first merge.
12. Google sign-in, last, because somebody else makes its client: by then they have had their message for as long as the DNS took.

### 3.5 One paste does it: `setup-saas.sh`

The kit's `setup-saas.sh` carries out section 3.4 in that order, on the person's Mac, from the root of the app's repository. Its first screen says everything it will ask for and what other people will do, and it asks for all of it there, before it changes anything. It reads what exists before it makes anything, shows no secret, writes the two messages other people work from, and watches the DNS records and the sign-in domain by itself until they are right. This is the whole of what the person is handed, as one block:

```
kit="$(mktemp -d)" && gh repo clone Your-Business-Today/project-process "$kit" -- --depth 1 --quiet && bash "$kit/setup-saas.sh" --domain <domain> --team <vercel team> --name "<the product's name>"
```

Settle the block before it is handed over, so that it is handed over once and in one shape: `--with-connector` where the app has a Claude connector, `--without-google` where it signs people in by email alone, `--without-staging` where the person has said the repository is to have no staging branch, and `--organisation <id>` where the Supabase account has more than one organisation (the Supabase connector's `list_organizations` says; where the option is needed and was left out, the run ends before it asks or changes anything, names each organisation by its id, and prints the whole command with the option on its end).

**Before the block, one message says everything the person will be asked for.** It comes first, the block is inside it, and nothing about the setup is sent before it. Fill it in from what is true of this app and send it as it stands:

```
Have these ready before you paste, so nothing stops the run:

1. A Supabase access token for the whole account. Make one at https://supabase.com/dashboard/account/tokens
2. A Resend API key with the permission "Full access". Make one at https://resend.com/api-keys
3. A yes or no to Supabase's custom domain add-on, which the sign-in address auth.<domain> needs. It is paid: $10 a month when the kit was written (20 December 2026), charged by the hour until it is switched off.

Then paste this into Terminal, from the repository's folder:

<the block, whole, in a code block of its own>

It asks for those on its first screen, and for the Google client at the very end. Within a few minutes it puts two messages on the clipboard, one for whoever holds <domain> and one for whoever does Google: paste them here once. If it stops, paste the same block again.
```

- **A line is left out where the run will not ask**: a key the Mac's keychain holds from an earlier setup, and the add-on where the project already has it. On the Mac, Claude reads which keys are held (section 3.1). From a thread it cannot, so each key's line ends *unless this Mac kept one from an earlier setup, which the first screen says before it asks*.
- **A line is added only where it is true**: a GitHub token of a person's that can open and merge pull requests on the repository (https://github.com/settings/tokens), only where neither the repository nor its organisation holds `PROMOTION_TOKEN` (the Your-Business-Today organisation shares one with its repositories); and, for an app that already signs people in with Google, whether its Google client lists `https://auth.<domain>/auth/v1/callback` yet.
- **The price is the script's own** (`setup-saas/add-on.sh`, with the date it was read). The first screen says Supabase's own price where the project already stands, and the run buys only at the price that was agreed (section 3.8).
- **With `--without-google`** nothing about Google is in it, and on the Mac the last paragraph says that Claude reads the two messages itself.
- **Nothing else is in it**: no stage names, no option to remember, no account of what the script does, no advice about a key.

**The product's name goes in the command, as its own site writes it** (`--name "mcp3d"`, `--name "Your Boat Today"`). Sign-in emails come from it and Google's branding is given it, exactly as written, and the run says the name on its first line and reads the sender back at the end. The app's short name cannot say how a brand is written: mcp3d's emails came from *Mcp3d* (20/12/2026), because the script made a name out of the short one. Left out, the short name is used as it stands, never recapitalised. A second run with `--name` renames the sender of an app already set up, with no new sending key (`--only email`), and a second run without it leaves the sender alone. Nobody is asked for the name mid-run: read it from the product's site or its `PROJECT.md`, and ask before the block only where neither says.

**The rule: a run asks at its start for everything it can know it needs, asks once, and never asks for what it or the Mac already holds.** On mcp3d.pro's day it was broken by a Resend key, a promotion token, a yes to a paid add-on and a Google client, each asked for in the middle of a run, and by the keys being asked for again by every run after the first. The cases, each with a test:

| What the run needs | Whose it is | When it is asked for | Asked for again? |
| --- | --- | --- | --- |
| A Supabase access token for the whole account (one scoped to a project cannot make a project) | The person at the Terminal | The first screen, with the page that makes one | No: it is kept in the Mac's keychain, and one in the shell (`SUPABASE_ACCESS_TOKEN`) is used before the keychain's |
| A Resend API key with full access (a sending key cannot add a domain) | The person at the Terminal | The first screen, with its page, and only by a run that touches email or DNS | No, in the same way (`RESEND_FULL_ACCESS_KEY`) |
| A key its service refuses | The same person | A typed one stops the run before anything is changed. One held from before is asked for again on the first screen, which says the service no longer takes it | Only then |
| The GitHub token the staging branch's promotion opens pull requests with | The repository's own `PROMOTION_TOKEN` secret, the one its organisation shares with it, or `PROMOTION_TOKEN` in the shell; failing all three, the person at the Terminal | The first screen, only where none of the three holds one. A return leaves it for later | Until one is held, and the readback says it is missing |
| A yes or no to the paid add-on | Whoever decides what is paid for | The first screen, with the price | Not once it is on. After a no, by the next paste. Where Supabase's price has changed by the time the run comes to buy, it rings and asks again first |
| Whether the Google client lists the new redirect URI, for an app that already signs people in with Google | Whoever does Google | The first screen | Until the sign-in address is switched on |
| Which Supabase organisation is to own the project, where the account has more than one | The person at the Terminal | Never as a question: the run ends before it asks or changes anything, names each by its id, and prints the whole command with `--organisation <id>` on its end | No |
| `gh` and the Vercel CLI signed in | The person at the Terminal | Never as a question: the run stops before its first screen with the one command that signs that tool in (`gh auth login`, `npx vercel@68 login`) | No |
| The DNS records | Whoever holds the domain | Never at the Terminal: one message, and the run reads the domain itself (section 3.7) | The message is shown once. A record entered wrongly gets a new message, complete by itself |
| The Google client's ID and secret | Whoever does Google | Last, after everything else, from the message the run wrote in its first minutes (section 3.6) | A return leaves Google off, and the next paste asks for the client and skips the rest |
| The session pooler's host, where Supabase's API names none | The person at the Terminal, from one page of Supabase's | Where it arises, in the `keys` stage: the run rings, gives the page, and asks once | Only if Supabase names none again |
| The product's name, the domain, the Vercel team | Claude, from the product's site, its `PROJECT.md` and Vercel | Never: they are in the block | No |
| The database password, the sending key | Nobody: the run makes them | Never | No |

A new case is a new row and a new test, never a new question in the middle of a run. A question may come in the middle only where its answer could not have been known at the start, as with a changed price or a host Supabase did not name, and then the run rings first.

**The same block carries on a run that stopped.** Every stage reads what stands before it makes anything, so a second paste makes nothing a second time, asks for no key the keychain holds, and shows no message that was already written. A run that stops says why in a sentence of its own, rings, and prints the whole command to paste. `--from <stage>` and `--only <stage>` are for one part of an app that already stands (`--only email --name "<name>"` renames a sender, `--only readback` reads everything back): neither is ever given to a person to carry on a run, or to add to a command they already have. The stages are `preflight`, `hosting`, `database`, `keys`, `github`, `email-domain`, `records`, `sign-in`, `email`, `auth-domain`, `connector`, `staging`, `google` and `readback`.

**The run speaks in its own words, and judges every result itself.** A line on the screen is the script's own sentence about what it read. The Vercel, Supabase and GitHub command lines' output is kept off the screen, so nobody has to judge another tool's colours or wording, and a person is never asked what a tool said. On mcp3d.pro (20/12/2026) the tools' output was shown as it came: a red line of Supabase's that was no failure was read as one and the run was cancelled, minutes passed with nothing on the screen, and the readback ended on Vercel's two red crosses for a domain that was working. The cases, each with a test:

| What happens | What the screen shows | What the run does |
| --- | --- | --- |
| A command line does its step | The script's sentence saying what now stands, and none of the tool's words | Carries on |
| A step is already done (the project made, the repository joined, a domain on the project) | Nothing of the tool's: the script read it first | Asks the tool for nothing, and carries on |
| A command line refuses a step the run cannot go on without | A sentence saying what the refusal stops, with the tool's words indented under it | Stops |
| Supabase's API will not do a step it should (the add-on, the OAuth server) | What Supabase said, then a ready prompt to paste into a Claude browser window, with the page's address and its labels | Waits by itself, reading Supabase until the step is done. Nobody presses return, and nothing is run again |
| A wait (a new project, the DNS records, the certificate, a step handed over) | What is awaited, then a line every five minutes saying it is still awaited | Carries on by itself when it comes |
| A message is ready for somebody else, or a question waits for the person at the Terminal | A bell, then the script's own sentence, so nobody has to watch the window | Waits for the answer, or carries on reading by itself |
| A run stops (a refusal, a wait that ran out, the person stopping it by hand) | The reason in a sentence, a bell, and the whole command to paste again | Ends. The same command carries on from what stands |
| A run cannot do what it was pasted to do (not the repository's folder, a tool missing, more than one Supabase organisation and none named) | What is wrong and what to change, before any question | Ends having changed nothing, and does not say to paste the same command, which would end the same way |

What each stage leaves behind:

| Stage | What exists afterwards |
| --- | --- |
| `preflight` | Nothing changed yet: the sign-ins checked, the first screen said, every question but the last asked, and each key that was typed kept in the keychain |
| `hosting` | The Vercel project named for the app, joined to the repository, the apex and `www` on it with `www` redirecting, and the Vercel app's comments on pull requests off |
| `database` | The one Supabase project, in London (`eu-west-2`), its password of letters and digits saved **before** it is made as the keychain item `<app>-db-password` |
| `keys` | `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY` on all three Vercel environments, `SUPABASE_SERVICE_ROLE_KEY` marked sensitive on Production and Preview (Vercel holds no sensitive value for Development), and `SUPABASE_DB_URL` on the repository. One that is already held is left as it stands |
| `github` | Auto-merge allowed, merged branches deleted, and a report of whether *Run test suite* is required |
| `email-domain`, `email` | The domain at Resend in `eu-west-1`, a sending key as `RESEND_API_KEY` with `EMAIL_FROM` on Production, and Supabase sending its sign-in emails through `smtp.resend.com` under the product's name. Each half is read by itself, so a run that stopped between the two finishes the other |
| `records` | The custom domain add-on on where it was agreed, the sign-in domain asked for at Supabase, the message with every DNS record and the message for whoever does Google both written, saved and on the clipboard, and every one of those records answering as it should (section 3.7) |
| `sign-in` | The site address, the return addresses and the four email links. An app whose site address is already `https://<domain>` is left as it stands |
| `auth-domain` | Sign-in at `auth.<domain>`, verified and switched on at Supabase, and Vercel reading it (section 3.8) |
| `connector` | With `--with-connector`, Supabase's OAuth server on: a client registers itself, and consent is asked at `/oauth/consent` |
| `staging` | The `staging` branch, made from a default branch that has passed *Run test suite*, with a report of where the token its promotion uses comes from |
| `google` | Google sign-in on, with the client that whoever does Google sent back, or left off for the next paste to ask again |
| `readback` | Nothing changed: everything read back by name, and what is left (section 3.11) |

The variable names stay `PUBLIC_SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY`, because the reference project's code reads them, but the values are Supabase's current keys: the publishable key (`sb_publishable_…`) and the secret key (`sb_secret_…`). The older `anon` and `service_role` keys are used only where a project has no others.

`SUPABASE_DB_URL` is the **session pooler** connection string: port 5432, the user `postgres.<ref>`, the database `postgres`. The direct `db.<ref>.supabase.co` address answers on IPv6 only, and GitHub's runners cannot reach it. A password that exists only in a dashboard field or a shell variable is lost: Entwined's was, and had to be reset. Supabase's API names the pooler's host. Where it names none, the run rings, gives the page that shows it (`https://supabase.com/dashboard/project/<ref>?showConnect=true&method=session`) and asks for the host, and an answer that is no pooler's host stores nothing.

### 3.6 Sign-in, and the pages Google asks for

The project's site URL is `https://<domain>`. A sign-in may return to four addresses: `/auth/callback` and `/auth/confirm`, on the domain and on `http://localhost:5173`. The four email templates (confirm, invite, magic link, recovery) link to `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=…`, so the app has an `/auth/confirm` route as the reference project does; Supabase's default templates link to its own address and break once the sign-in domain is on. All of it is written through the Management API (`PATCH /v1/projects/<ref>/config/auth`), which `setup-saas.sh` does. Never `supabase config push`: it pushes every other local setting with them.

Google has no API for its side, so it is the one dashboard job in this section, and it is somebody else's. **The run writes the whole of it as one message for whoever does Google**, in the `records` stage, beside the DNS message: what to have ready (the company's Google account, a square logo of 120 by 120 pixels, a support address), then seven steps, each with its page and every value to type. They are the project, the app's registration, the branding (home page, authorised domain, privacy and terms links, the logo), the audience External and published, the scopes `openid`, `email` and `profile`, a Web application client whose redirect URIs are **both** `https://<ref>.supabase.co/auth/v1/callback` and `https://auth.<domain>/auth/v1/callback` from the start, and Search Console's proof that the domain is theirs. It ends with what to send back, and what comes later. It is passed on whole and as written (section 3.9), never retyped, summarised or sent a step at a time.

**The client's ID and secret are the last thing the run asks for**, once everything else is done, and neither is shown as it is typed. A return there leaves Google sign-in off and everything else finished, and the same block, pasted once the client exists, asks for the client and skips the rest. The secret goes from whoever made the client straight to the person at the Terminal, privately: never into a chat with Claude, onto a task, or into a group chat.

`--without-google` is for an app that signs people in by email alone: nothing about Google is written or asked. An app that already signs people in with Google keeps its client and is asked for none; its sign-in address is switched on only once that client lists the new redirect URI, which the first screen asks about (section 3.8).

Google's branding needs live pages, so `/privacy` and `/terms` are built in the first pull request, in plain English, and said to be interim until a solicitor's wording replaces them.

### 3.7 The DNS records: one message, then the script watches

The `records` stage reads what the domain's own nameserver says now for every record the app needs, and writes **one message** for whoever holds the domain: where to sign in, each record as a step to ADD, CHANGE or DELETE with every value, how each kind of step is done there, and what to leave alone. It prints the message between two marked lines and saves it in the repository's folder at `.git/setup-saas/dns-message.txt`, with the message for whoever does Google beside it at `.git/setup-saas/google-message.txt` (section 3.6). Both go on the clipboard together, one under the other with a line of `=` between them, and the run rings. That message is what is sent, whole and as written. Nothing else the stage prints is ever sent on: every other line is the comparison (*says X, should say only Y*), which is for the person at the Terminal, and a line of it sent by itself is how mcp3d.pro's parking addresses came to be entered as its records (20/12/2026).

Then nobody presses return. The stage reads the domain every 30 seconds, shows the comparison each time it changes, and carries on by itself once every record is right. Where a record is entered wrongly it writes a new message, complete by itself, for what is left. Records that are already right mean no message and no wait.

**A message already written is never shown a second time.** Where the same block is pasted again before anyone has touched the records, the run says that the message already written still says everything that is left and where it is saved, puts nothing on the clipboard, and waits as before. So a second message reaches whoever holds the domain only when what they have to do has changed.

The records:

1. Vercel's: the `A` record or records at `@` and the `CNAME` for `www`, read from Vercel for this project, never from memory. They differ from project to project.
2. The sign-in domain's: `CNAME`, name `auth`, to `<ref>.supabase.co.`, and the `TXT` record or records that prove the domain to Supabase, the certificate's at `_acme-challenge.auth`. The stage has them because it asks Supabase for the sign-in domain before it writes the message (section 3.8).
3. Resend's: the records it names for the domain.
4. Google Search Console's `TXT` at `@`, which Google gives in step 7 of the message for whoever does Google. That message says to do step 7 first where the domain's other records are still to be entered, so that every record is entered in one visit.

A second message is sent in one case only, and the script decides it, never a person: where Supabase will not name the proof until the `CNAME` answers, or the add-on was not agreed when the first message was written. The first message then says that one more record follows, and `auth-domain` sends it, complete by itself, and watches for it.

A step is worded from what the domain says, never from a fixed list: a record already at a name the app needs, such as a registrar's parking `A` record at `@` or the `CNAME` it leaves at `www`, is a CHANGE and never a second record. Names are relative (`auth`, never `auth.<domain>`), a host name's value ends with a dot, and a mail server's priority is a field of its own. Where the nameservers are `domaincontrol.com`, which is GoDaddy and 123 Reg, the message gives their sign-in pages and buttons and says to leave the `NS`, `SOA`, `_domainconnect` and any `_dmarc` record as they are. Anywhere else it names the nameservers and keeps to what every DNS page has.

### 3.8 The custom sign-in domain

Without it Google's consent screen says *continue to `<ref>.supabase.co`*, and Google will not verify the brand. The script does all of it through Supabase's Management API, so nobody runs `supabase domains` and nobody opens the dashboard for it:

1. **The add-on is agreed on the first screen, then switched on by the script.** It is paid: $10 a month on 20/12/2026, charged by the hour to the organisation that owns the project until it is switched off, and outside the spend cap. The first screen says the price (Supabase's own where the project already stands, the script's own with its date for a project not yet made) and asks once, with the other questions. On a yes the `records` stage switches the add-on on itself (`PATCH /v1/projects/<ref>/billing/addons`), and only at the price that was agreed: where Supabase's price is by then another, the run rings and asks again before it buys. Where Supabase's API refuses, as it may for a token that is not allowed to buy, the script shows what Supabase said, prints a ready prompt for a Claude browser window with the add-on's page, and reads Supabase until the add-on is on. On a no the rest of the setup carries on, the site signs people in at `<ref>.supabase.co` for now, and the same block, pasted again, asks again.
2. **The sign-in domain is asked for in the `records` stage** (`POST /v1/projects/<ref>/custom-hostname/initialize`), before the DNS message is written, so the proof is one of its records (section 3.7).
3. **`auth-domain` asks Supabase to check until it says verified** (`POST …/custom-hostname/reverify`, once a minute for up to 90 minutes; the certificate can take 30), saying a line when the status moves and, while it waits, one every five minutes.
4. The Google client already lists the `auth.<domain>` redirect URI (section 3.6). An app that signed people in with Google before it had a sign-in domain is asked on the first screen whether its client lists it yet: on a no the domain is left verified and ready, not switched on, and the run says what whoever does Google adds, and at which page.
5. **It is switched on** (`POST …/custom-hostname/activate`).
6. `PUBLIC_SUPABASE_URL` on Vercel becomes `https://auth.<domain>`, and a site that is already deployed is built again, since a `PUBLIC_` value is built in; one not yet deployed is built with the new address by its first merge. Everyone signed in signs in once more.

**The script goes by the status Supabase gives, never by its words, and a person is never asked what Supabase said.** On mcp3d.pro (20/12/2026) the script printed Supabase's answers and asked *does it say the domain is verified?*; once the domain had verified, Supabase refused the next check with *Verification has been completed, please proceed to activation.*, shown in red, and the person took it for a failure and cancelled. The cases, each with a test:

| The `status` Supabase gives | What it means | What the script does |
| --- | --- | --- |
| none, or `1_not_started` | No sign-in domain has been asked for | Asks for it |
| `2_initiated` | Supabase is waiting to see the proof | Sends the proof if it is not in the DNS yet, then asks for a check |
| `3_challenge_verified` | The proof is seen, and Supabase is setting the domain up | Asks for a check |
| `4_origin_setup_completed` | Verified, and ready to switch on | Switches it on, and asks for no further check: Supabase refuses one now, and that refusal is not a failure and is never shown |
| `5_services_reconfigured` | Switched on | Nothing at Supabase; Vercel is still made to read it |
| Still not verified after 90 checks | Something is wrong with the record | Stops with the reasons Supabase gives, and the command to paste again |

**A project that already has a sign-in domain keeps it.** Your Business Today and Carp Mania sign in at `api.<domain>`, from before the kit. Every stage reads the project's own sign-in domain first and uses it wherever this skill says `auth.<domain>`; one at another domain altogether stops the run with nothing changed.

A Claude connector signs in through Supabase's OAuth server, which the `connector` stage switches on with the same settings call as sign-in (`oauth_server_enabled`, dynamic client registration allowed, the authorization path `/oauth/consent`) and then reads back (https://supabase.com/docs/guides/auth/oauth-server/getting-started). Only where Supabase refuses the settings, or still reads the server as off, does it hand the step over: a ready prompt for a Claude browser window with the page (`https://supabase.com/dashboard/project/<ref>/auth/oauth-server`) and its settings by their labels (*Enable the Supabase OAuth Server*, *Authorization Path*, *Allow Dynamic OAuth Apps*, *Save changes*), and it reads Supabase until the server is on. It comes after the sign-in domain, because the connector's issuer is `PUBLIC_SUPABASE_URL` and must be the address people see.

### 3.9 Each person's step is a task in Your Business Today

The setup has steps that are not Claude's, and each is a task on the project in Your Business Today from its first minutes, holding the whole of what its person needs, so that nobody's part reaches them in pieces through a chat and none surfaces at the end as a surprise. Raise them as soon as the project exists there (section 3.3), as the connector's doctrine says for a job a person does: each in its department, none titled with a person's name, each assigned to its person (`add_task_assignees`) and carrying one message that waits on them (`post_message` with `waitingOn`, `askKind` setup).

| The task | Department | Whose | What is on it, whole | Done when |
| --- | --- | --- | --- | --- |
| *Run the setup of `<domain>`* | infrastructure | Whoever is at the Terminal | The opening message of section 3.5: what to have ready, the price, the block | The run has read everything back (section 3.11) |
| *Enter the DNS records for `<domain>`* | infrastructure | Whoever holds the domain | The DNS message, as the run wrote it | The run reads every record as right. Nothing is sent back |
| *Make the Google sign-in client for `<product>`* | infrastructure | Whoever does Google | The Google message, as the run wrote it, and the logo as a square image | The client's ID is on the task and its secret has reached the person at the Terminal, privately |
| *Have Google verify the brand of `<product>`* | administration | Whoever does Google | The LATER part of the Google message | Google shows the name and the logo at sign-in. It waits for the client's task (`waitsForTaskId`), the live `/privacy` and `/terms`, and the sign-in domain |

The first three run side by side, and none waits for another: the run ends only after the other two are done. With `--without-google` the last two are not raised.

How it runs:

1. Raise the tasks, and send the opening message both on the first task and in the chat the person is in (rule 6: the whole block, there).
2. Within minutes the run puts both messages on the clipboard. From a project thread the person pastes them once, as they came, and Claude puts each on its own task, whole, as the message waiting on its person. On the Mac, Claude reads them from `.git/setup-saas/` itself. Where the person sends one on by hand as well, it goes as it stands: it is complete, and nothing is added to it.
3. The run watches the DNS itself, so nobody reports that the records are in. When it carries on, the DNS task is tied off with what the run read.
4. Whoever makes the Google client posts its ID on its task and gives the secret to the person at the Terminal, privately. A message then waits on the person at the Terminal: type both at the run's last question, or, where that window was closed, paste the same block again, which is whole in that message. The secret never goes on a task.
5. The readback goes in the work log of the setup's own task and in `PROJECT.md` (section 3.11). The first task is tied off with it, and each of the others as its step is read back as done.

Who these people are is the project's to say. Unless it says otherwise (20/12/2026): James is at the Terminal and does Supabase and Vercel himself, and Jeremy holds the domains (GoDaddy and 123 Reg), does Google's console, and decides what is paid for. Where the person at the Terminal does not decide what is paid for, the add-on's yes is asked of the one who does before the block is pasted, as a message waiting on them with the price (`askKind` information). It never holds the setup up: without a yes the first screen is answered no, everything else is set up, and the same block asks again later.

**A key only a person can obtain**, where the app has one (a third party's API key, the solicitor's wording), is a message waiting on them on the task that needs it, never a task of its own. Where the app has a Vercel cron, its `CRON_SECRET` is made on the Mac and piped to Vercel, never asked for.

### 3.10 What a connector cannot do

The Vercel and Supabase connectors read well and do a little. From a project thread they cannot: change the sign-in settings, buy the add-on, make the sign-in domain, read the secret key, set a GitHub secret, or carry out any step that asks the person to confirm a cost (creating a project, applying a migration), because that question never reaches them and the call times out. A connector connected after a thread began is not in that thread. So the setup is the script on the Mac, and a connector is for reading back.

### 3.11 Read it all back, then tie off

Nothing is reported done from what a command was told to do. The `readback` stage reads each one, by name and never by value, and says it in a sentence of its own: the Supabase project with its ref and region, the Vercel project with the repository it is joined to, its domains and the names of its variables, the repository's secrets by name and the ones its organisation shares with it, whether the staging branch is made, the sign-in domain, whether Google sign-in is on, what sends the sign-in emails and the name they come from, the OAuth server where there is a connector, and the DNS comparison once more. It shows no table of another tool's, and the report says what the reading says. **It ends with what is left**, each thing with how it is picked up, which is always the same block pasted again, or with *Nothing is left for this command to do*.

From a project thread the person pastes everything from `== readback` down, once. On the Mac, Claude runs the readback itself: the block with `--only readback` on its end, which asks nothing where the keychain holds the Supabase token. Then check that the first merge after the setup did start a `run migrations` run and a production deployment.

Then write what a later session will need into the repository's `PROJECT.md` and the task's work log, never only into one Claude account's memory: the Supabase project's name, ref and region, the keychain item that holds its password, the Vercel project and team, the domain and its sign-in domain. Tie the task off as `CLAUDE.md` says.

### Secrets, throughout

The database password, the secret key, the connection string, the Google client secret, the Resend keys and any access token are never printed, echoed, logged, pasted into a chat or written to a file that outlives the step. They pass between commands in a shell variable or a pipe, with no `set -x`, and a report gives a name and a yes or no, never a value. The project's address, its ref and the publishable key are not secret.

One place holds a key after a run, so that no later run asks for it: that Mac's login keychain, where the two keys a person types are kept as the items `setup-saas-supabase-access-token` and `setup-saas-resend-full-access-key` (account `setup-saas`), beside the database password's `<app>-db-password`. The Google client secret is kept nowhere: it goes to Supabase and is gone. The messages the run saves in `.git/setup-saas/` hold no secret. A secret never goes on a task in Your Business Today, and a person is never asked to paste one into a chat with Claude.
