---
name: project-setup
description: Set up a new project by its type — decide first whether it is a business portal (a customer portal, Blazor on Azure, made from the live portals of the type) or a high volume SaaS (SvelteKit, Tailwind and TypeScript on Vercel and Supabase), then carry out that type's setup rather than inventing one. For a SaaS, Claude does the setup itself, with the kit's setup-saas.sh, which carries out every stage in the order that works (Vercel, Supabase, keys, the migration secret, email, one list of DNS records, sign-in and Google, the custom sign-in domain) through the CLIs on the person's Mac, and asks the person only for what needs their own sign-in. Use when the person says "Set up the project", "set up a new project", "add the project process" to a repository with no site in it yet, "set up Supabase and Vercel", or names a domain and asks for a new site to be made ready. Not for a repository that already runs: the bootstrap alone refreshes the kit there.
---

# Setting up a new project

A new project is set up the way the others were, never a way thought up for it. The person has set this up before and does not want to again: every step below is one Claude does, and the person is asked only for a sign-in or a record at their registrar.

## Before anything: four rules this skill exists for

Each was broken on the day Your Boat Today was set up (22/11/2026), and each cost the person an afternoon.

1. **"The project process" is this kit.** *Add the project process* means run its bootstrap and follow its `CLAUDE.md`. It never means write a process: no `CLAUDE.md` of your own, no workflow of your own, no checklist of your own. Where the kit does not cover something, read how the reference project does it (section 3) and copy that.
2. **One Supabase project for one app.** Never a second one for staging, previews or tests, and never offered as a choice. None of the person's projects has two.
3. **The work is tasked in Your Business Today.** Goals and user stories on the project there, never GitHub issues or milestones.
4. **Say what exists only after reading it.** A run that was stopped, or a machine that went offline, may have created the thing before it stopped. Before saying *nothing was created*, and before creating anything, list what is there (`supabase projects list`, the Vercel project's variables, `gh secret list`) and report what the list says. A session once told the person an interrupted run had created nothing; it had created the Supabase project.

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

### 3.1 Make sure Claude can reach the services

The setup touches Supabase, Vercel and GitHub settings, and a cloud session on its own reaches none of them: its GitHub access cannot change repository settings or secrets. So before the first step, find a route and say which one is in use.

- **Claude Desktop beside the CLIs.** The person's Mac has `supabase`, `vercel` and `gh` signed in. Work there (a session started in Claude Desktop, or a cloud thread linked to it by Remote Control) and check each: `supabase projects list`, `vercel whoami`, `gh auth status`. This route does every step below, and it works from every Claude licence because the sign-ins are the Mac's.
- **One paste on the Mac.** Where Claude cannot work on the Mac, the person pastes one block there and the kit's `setup-saas.sh` does every step (section 3.5). This is the route from a project thread.
- **The connectors.** The Vercel and Supabase connectors read what exists from any session, and do little more (section 3.10). They are an account's setting, so they are connected once on each licence, and one connected after a thread began is not in that thread.

Where neither is reachable, ask for one in a single message and carry on with section 3.2, which needs neither:

> To set this up myself I need to work on the Mac where `gh` and `vercel` are signed in: open this project in Claude Desktop there and allow me to work. If you would rather not, I will give you one block to paste into Terminal there, from the repository's folder, and it does the whole setup.

Do not write the person a checklist of dashboard steps instead, and never hand the setup over a step at a time. A list of steps for them to click through is the outcome this skill is here to prevent (James, 2/12/2026: "this should have all been in the npx command").

### 3.2 The repository

1. SvelteKit 2 with Svelte 5, TypeScript and Tailwind 4, with npm on Node 22, and `@sveltejs/adapter-vercel`. Routes in `src/routes`, components in `src/lib/components`, the Supabase clients in `src/lib/supabase`, the server's commands, queries and gates in `src/lib/server`, and the sign-in return at `src/routes/auth/callback`.
2. `.env.example` names `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY`. `SUPABASE_SERVICE_ROLE_KEY` is read by the server alone and is never given a `PUBLIC_` prefix.
3. Run the bootstrap: `bash bootstrap.sh --type saas`. It installs the kit on the `sveltekit` stack with the workflow that runs migrations. A new project has a `staging` branch from its first day unless the person says otherwise: `setup-saas.sh` makes it (its `github` stage), and the bootstrap is run again once it exists, on a branch, so the promotion workflow is installed. A project already running without one is left as it is.
4. Migrations are `supabase/migrations/0001_tables.sql`, `0002_policies.sql` and so on. Every table has row level security turned on, and its policies written, in the migrations that make it. They run themselves on a merge, through the repository secret `SUPABASE_DB_URL` (section 3.5); nobody runs one by hand, and none is merged before that secret exists (section 3.4).
5. Make `scripts/check-before-push.sh` run what the required check runs: the audit's tests, `npm ci`, `npm run check` and `npm run build`. The organisation's ruleset requires a check named exactly **Run test suite** on every pull request, and the kit's workflow reports it; a job under any other name leaves every pull request unable to merge.
6. Write `PROJECT.md`: what the product is, the type, how it is built, the one database, where it is hosted and the domain.
7. All of it on a branch, as a pull request that merges at green, as `CLAUDE.md` says.

### 3.3 Your Business Today

On the project there (`update_project_details`): the repository's address, its default branch and the live address. The product's plan is raised as goals with user stories under them, each story with the chunks it will be built in as its subtasks, read back to the person once before it is created. This setup is itself a task on the project, and its work log is where the facts in section 3.11 are written. The jobs that are a person's are raised now, not at the end (section 3.9).

### 3.4 The order that works

Entwined's setup (2/12/2026) took a day that should have been an hour, and nearly all of it was order: steps handed over before the thing they needed existed. So the order is fixed, and nothing is merged into the default branch until stage 4 has run:

1. The Vercel project, with the apex and `www` domains on it.
2. The one Supabase project, its password in the keychain first.
3. The Supabase keys on Vercel. A build without `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY` fails, and every merge before them is a failed deployment.
4. The repository secret `SUPABASE_DB_URL`. Every merge before it is a red `run migrations` run and a `FIX: run migrations failed` task raised for nothing, and a migration merged before it never runs by itself afterwards.
5. The email domain at Resend, made now only so that its records are known.
6. **Every DNS record, as one list**, to whoever holds the domain. DNS is the slow step and someone else's, so it is asked for once and early, never a record at a time.
7. The sign-in settings and Google.
8. Sending email, once the records answer.
9. The custom sign-in domain, whose own order is strict (section 3.8).
10. The OAuth server, where the app has a Claude connector.

### 3.5 One paste does it: `setup-saas.sh`

The kit's `setup-saas.sh` carries out section 3.4 in that order, on the person's Mac, from the root of the app's repository. It reads what exists before it makes anything, shows no secret, and pauses only where a dashboard is the one way. Where Claude works on the Mac it runs the script itself; where it cannot, this is the whole of what the person is handed, as one block:

```
kit="$(mktemp -d)" && gh repo clone Your-Business-Today/project-process "$kit" -- --depth 1 --quiet && bash "$kit/setup-saas.sh" --domain <domain> --team <vercel team>
```

It needs `gh` and the Vercel CLI signed in (`gh auth login`, `npx vercel login`), and it asks for two things it cannot make: a Supabase access token for the whole account (https://supabase.com/dashboard/account/tokens; a token scoped to one project cannot create a project) and a Resend API key with full access (https://resend.com/api-keys). A run that stopped is run again with `--from <stage>`; `--only <stage>` runs one. The stages are `preflight`, `hosting`, `database`, `keys`, `github`, `email-domain`, `records`, `sign-in`, `email`, `auth-domain`, `connector` and `readback`. `--with-connector` adds the OAuth server, and `--without-staging` leaves the repository with no staging branch.

What each stage leaves behind:

| Stage | What exists afterwards |
| --- | --- |
| `hosting` | The Vercel project named for the app, joined to the repository, the apex and `www` on it with `www` redirecting, and the Vercel app's comments on pull requests off |
| `database` | The one Supabase project, in London (`eu-west-2`), its password of letters and digits saved **before** it is made as the keychain item `<app>-db-password` |
| `keys` | `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY` on all three Vercel environments, `SUPABASE_SERVICE_ROLE_KEY` marked sensitive on Production and Preview (Vercel holds no sensitive value for Development), and `SUPABASE_DB_URL` on the repository |
| `github` | Auto-merge allowed, merged branches deleted, the `staging` branch, and a report of whether *Run test suite* is required |
| `email-domain`, `email` | The domain at Resend in `eu-west-1`, a sending key as `RESEND_API_KEY` with `EMAIL_FROM` on Production, and Supabase sending its sign-in emails through `smtp.resend.com` |
| `records` | The one list of DNS records (section 3.7) |
| `sign-in` | The site address, the return addresses, the four email links, and Google sign-in |
| `auth-domain` | Sign-in at `auth.<domain>`, and Vercel reading it |

The variable names stay `PUBLIC_SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY`, because the reference project's code reads them, but the values are Supabase's current keys: the publishable key (`sb_publishable_…`) and the secret key (`sb_secret_…`). The older `anon` and `service_role` keys are used only where a project has no others.

`SUPABASE_DB_URL` is the **session pooler** connection string: port 5432, the user `postgres.<ref>`, the database `postgres`. The direct `db.<ref>.supabase.co` address answers on IPv6 only, and GitHub's runners cannot reach it. A password that exists only in a dashboard field or a shell variable is lost: Entwined's was, and had to be reset.

### 3.6 Sign-in, and the pages Google asks for

The project's site URL is `https://<domain>`. A sign-in may return to four addresses: `/auth/callback` and `/auth/confirm`, on the domain and on `http://localhost:5173`. The four email templates (confirm, invite, magic link, recovery) link to `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=…`, so the app has an `/auth/confirm` route as the reference project does; Supabase's default templates link to its own address and break once the sign-in domain is on. All of it is written through the Management API (`PATCH /v1/projects/<ref>/config/auth`), which `setup-saas.sh` does. Never `supabase config push`: it pushes every other local setting with them.

Google has no API for its side, so it is the one dashboard job in this section, done once in the Google Auth Platform with every value the script prints: the branding (home page, authorised domain, privacy and terms links, a 120 by 120 logo), the audience External and published, the scopes `openid`, `email` and `profile`, and a Web application client whose redirect URIs are **both** `https://<ref>.supabase.co/auth/v1/callback` and `https://auth.<domain>/auth/v1/callback` from the start.

Google's branding needs live pages, so `/privacy` and `/terms` are built in the first pull request, in plain English, and said to be interim until a solicitor's wording replaces them.

### 3.7 The DNS records: one list, five sets

The `records` stage prints every record, names relative to the domain, and puts the list on the clipboard for whoever holds the domain:

1. Vercel's: the `A` record or records at `@` and the `CNAME` for `www`, read from Vercel for this project, never from memory. They differ from project to project.
2. The sign-in domain's: `CNAME`, name `auth`, to `<ref>.supabase.co.`
3. Resend's: the records it names for the domain.
4. Later, the sign-in domain's proof: a `TXT` at `_acme-challenge.auth`, which exists only once `auth-domain` has run.
5. Later, Google Search Console's `TXT` at `@`, which comes with that job (section 3.9).

At 123 Reg and GoDaddy, whose nameservers are `domaincontrol.com`: the parked `A` record at `@` is deleted first and web forwarding turned off; a `CNAME` for `www` is already there and is edited, since a second cannot be added; names are entered relative (`auth`, never `auth.<domain>`); a host name's target ends with a dot; and the `NS`, `SOA`, `_domainconnect` and any `_dmarc` record stay as they are.

### 3.8 The custom sign-in domain

Without it Google's consent screen says *continue to `<ref>.supabase.co`*, and Google will not verify the brand. Its order is strict, and each step out of order is an error the person sees:

1. The custom domain add-on is switched on, in the dashboard, since it is paid and nothing else can buy it: `https://supabase.com/dashboard/project/<ref>/settings/addons?panel=customDomain`.
2. The `auth` `CNAME` answers. `domains create` is refused before it does.
3. `supabase domains create --custom-hostname auth.<domain> --remote=<ref>` prints the `TXT` record.
4. That record is entered, and `supabase domains reverify --remote=<ref>` is run until it verifies, which can take 30 minutes.
5. The Google client already lists the `auth.<domain>` redirect URI (section 3.6).
6. `supabase domains activate --remote=<ref>`.
7. `PUBLIC_SUPABASE_URL` on Vercel becomes `https://auth.<domain>`, and the site is redeployed, since a `PUBLIC_` value is built in. Everyone signed in signs in once more.

The Supabase CLI's `--project-ref` is deprecated: it is `--remote=<ref>` from version 3.

A Claude connector signs in through Supabase's OAuth server, which only the dashboard switches on: under Authentication, then OAuth Server, with dynamic client registration allowed and the authorization path `/oauth/consent` (https://supabase.com/docs/guides/auth/oauth-server/getting-started). It comes after the sign-in domain, because the connector's issuer is `PUBLIC_SUPABASE_URL` and must be the address people see.

### 3.9 The jobs that are a person's are raised at the start

Three jobs here are not Claude's, and each is raised on the project in Your Business Today when the setup begins, so none surfaces at the end as a surprise:

- **The DNS records**, an ask (`askKind` setup) waiting on whoever holds the domain, carrying the one list.
- **Google Search Console and brand verification**, an administration task assigned to whoever does them for the business (Jeremy), with the logo attached: verify the domain in Search Console, then submit the brand for verification. It is not development, and it waits for the live `/privacy` and `/terms` and for the sign-in domain.
- **A key only a person can obtain**, where the app has one: a third party's API key, or the solicitor's wording. Each is an ask on the task that needs it. Where the app has a Vercel cron, its `CRON_SECRET` is made on the Mac and piped to Vercel, never asked for.

### 3.10 What a connector cannot do

The Vercel and Supabase connectors read well and do a little. From a project thread they cannot: change the sign-in settings, buy the add-on, make the sign-in domain, read the secret key, set a GitHub secret, or carry out any step that asks the person to confirm a cost (creating a project, applying a migration), because that question never reaches them and the call times out. A connector connected after a thread began is not in that thread. So the setup is the script on the Mac, and a connector is for reading back.

### 3.11 Read it all back, then tie off

Nothing is reported done from what a command was told to do. The `readback` stage reads each one, by name and never by value, and the report says what the reading says: the Supabase project with its ref and region, the Vercel variables and domains, the repository's secrets, the sign-in domain. Then check that the first merge after the setup did start a `run migrations` run and a production deployment.

Then write what a later session will need into the repository's `PROJECT.md` and the task's work log, never only into one Claude account's memory: the Supabase project's name, ref and region, the keychain item that holds its password, the Vercel project and team, the domain and its sign-in domain. Tie the task off as `CLAUDE.md` says.

### Secrets, throughout

The database password, the secret key, the connection string, the Google client secret, the Resend keys and any access token are never printed, echoed, logged, pasted into a chat or written to a file that outlives the step. They pass between commands in a shell variable or a pipe, with no `set -x`, and a report gives a name and a yes or no, never a value. The project's address, its ref and the publishable key are not secret.
