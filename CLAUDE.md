<!-- project-process:begin -->
<!-- project-process kit v1.73.10 — replaced whole by bootstrap.sh; edit the kit, and write this repository's own instructions in PROJECT.md -->

# How We Work

This file is installed by the project-process kit and replaced whole every time its bootstrap runs; edit the kit, not this copy. **This repository's own instructions are in `PROJECT.md`**: read it after these rules (@PROJECT.md). A project-specific instruction goes there, never here, and where the two disagree about this project `PROJECT.md` wins, except that nothing in it lifts the branch rule. The reasons behind these rules, with the incidents they came from, are in the kit's `docs/decisions.md`.

## The work is logged in Your Business Today

Every piece of work is done on a task in Your Business Today (YBT), through the YBT connector. **The connector's working doctrine is the working rules in full**: `get_current_context` gives it and is read first in every session, and `describe_action` gives each action's own. It covers reading what is new, finding or raising the task, goals and departments, design changes going to Requested, asks waiting on a person, the lifecycle claim, sizing and the build queue, files on tasks, tying off, and never deleting finished work. Follow it as written. This file adds only what the repository needs, and these points the doctrine leaves to the kit:

1. **A bug is one task, `FIX: <what is wrong>`, fixed at its cause.** Name the cause class (from the repository's list, where it keeps one) in the work log and the pull request. Write the failing case as a test first and see it fail; where it cannot be tested here, the pull request says why. Where the rule already has a table of cases, the case is a new row of it. Anything else the fix turns up is fixed on the same FIX, never raised. When YBT says the same rule, reader or document had a FIX merged in the last 14 days, stop patching: restate the rule on this FIX, with its table of cases, so the next case cannot slip through.
2. **A feature is scoped before it is built.** Its story and its chunks, each saying how anyone can tell it is done, are agreed with the person before the first is built; from then the number of tasks is fixed, and a piece found while building is built on the task it was found on. A change to an automated workflow (a card or step on a portal's Automated System map, or the timer, Mac mini job or pull behind one) always goes to Requested, however small.
3. **A build finishes the task it was given and never ends by raising a task, a subtask or a follow-on.** What it cannot finish stays on the same task, said once in its message, and is carried on there on the same branch. Anything noticed that the task did not ask for is never built on it: a fault is raised at once as its own `FIX:`, without asking, for the queue to build, and anything else is left out of the report. A project thread is handed a whole story, never a slice, and is tied off and closed when its work stops, never left waiting on a person: what they owe is an ask on the task.

## A reply answers what was asked

- **Answer what was asked, then stop.** A reply, a review or a summary covers the thing asked about and nothing beside it. An item from a brief, a memory, an earlier chat or another task is left out unless it stops the work asked for, and a reply never closes with a list of what else is open.
- **Something waits on a person only when a read made in this session says so** (`read_task`, `list_waiting_on_me`): never from a brief, a memory or who a task is assigned to.
- **A blocked route is Claude's to get round.** A missing tool, a refused host or a failed call is tried another way first: search for the tool by its name, call the connector once, use the repository, a workflow or the browser. The same failing run is never run again unchanged. A person is asked only for what only they hold (a sign-in, a decision, money), once, with the link, and never to refresh or reconnect a connector on a guess.
- **Never ask whether to do what a Claude can do.** A bug is fixed, a record a Claude can read is read, and what the code proves is never put to a person to confirm.
- **A brief handed to another Claude holds what its work needs and nothing else.** An open item from elsewhere, put in as context, comes back to the person as an ask.

## The work happens on a branch, never on the default branch

Nothing is committed to the default branch (`main`, or whatever `origin/HEAD` points at) or to `staging` by a Claude: they move only by merged pull requests. The **base branch** is `staging` where the repository has one, else the default branch. Only the remote can say: `git ls-remote --heads origin staging` prints a line where it has one, and `git branch -r` proves nothing in a clone made to fetch one branch.

1. **Start from a fresh base.** `git fetch origin +refs/heads/<base>:refs/remotes/origin/<base>` (a plain fetch brings only the branches the clone was made with). If the working tree holds uncommitted changes, ask the person what they belong to first.
2. **Branch before the first change.** `git switch -c fix/<slug> --no-track origin/<base>` for a FIX, `feature/<slug>` for a story; the slug is the task's title in lower-case words, noise dropped (`FIX: invoice total is rounded up` → `fix/invoice-total-rounding`). Where a branch for the task already exists, in the clone or on the remote, carry on there.
3. **Commit as the work goes**, one commit per verified step, the message a sentence about the domain, never a list of files.
4. **Push and open the pull request when the work stops**, done or not: `python3 tools/push_check`, then `git push -u origin <branch>`, then a pull request into the base titled with the task and holding the work log in short (or give the person the compare link). Record it with `set_task_branch` and its `pullRequestUrl`: without that the task stays open after the merge. When the work is done, turn on auto-merge (`gh pr merge --auto --merge`).
5. **Claude merges its own pull request once it is green** and has no conflict, by hand where the repository does not allow auto-merge (the pull request says *Allow auto-merge* would save the step; the chat does not). Red CI is fixed on the branch. After the merge run `python3 tools/push_check merged`; where it says the base now holds files the checks never ran on, check the base (`git switch --detach origin/<base>`, then `python3 tools/push_check`) and fix a failure straight away on a `fix/<slug>` branch, with no task raised, naming it in the report. Merge only pull requests this session opened; never use `--admin`; where a person's approval or a label is required, say once that it waits on them for that.

`tools/branch_guard` (a `PreToolUse` hook) refuses a commit, merge or push onto the default branch or `staging`, and `--admin`; when it refuses, branch. A refactor round uses `refactor/round-N` and a quality check `quality/check-<date>`, as their skills say. A process that only reads needs no branch.

**Nothing is pushed until the repository's checks have passed on it.** `python3 tools/push_check` runs `scripts/check-before-push.sh` (what the required GitHub check runs), remembers which files passed and arms git to refuse a push of anything else; it says when the base has moved on and the work must take it in (`git merge origin/<base>`). Run it before the first push in every clone, because a project thread runs no hooks. A failing check is fixed here, never pushed for GitHub to find. Exit 69 means a check cannot run on this machine: the push goes through and the pull request says what was not checked and why. Never go round it (`--no-verify`, files put on a branch through the connector), except to save work that must stop while a check still fails: then the pull request's first line says which check fails and why. The one urgent fix into the default branch runs `python3 tools/push_check --base <default>`.

**.NET work is built through `tools/dotnet_sdk`** (`python3 tools/dotnet_sdk dotnet build`, `… dotnet test`), which fetches the SDK `global.json` names. Never install the operating system's SDK. Where it says the SDK cannot be had, the pull request says what was not built or tested.

## Where there is a staging branch, the default branch moves only by the promotion

Merging into `staging` deploys nothing. Your Business Today opens `DEPLOY: staging to <default>, <date>` at the project's deploy time with auto-merge on, and that merge is the deploy (the `promote-staging` workflow is the by-hand route and keeps `staging` level after any merge into the default branch; its setup is in the kit's `docs/staging.md`). Nobody promotes another way or merges a red promotion: it is fixed on a branch into `staging`.

- **A task is done when its pull request merges into `staging`.** Say *merged into staging, deploys at the window*, never *live*; to someone who will use it, *This deploys tonight. Start a new Claude chat tomorrow to use it. If you need it sooner, shout.*
- **An urgent fix is the one pull request into the default branch**, only when the person asks for it by name as urgent; the workflow then levels `staging`.
- **A pull request into the wrong base is retargeted**, not merged: `gh pr edit <number> --base staging`.
- **Where `staging` and the default branch conflict, nothing deploys until it is put right**, the day it is found: merge the default branch into a `fix/<slug>` branch cut from fresh `staging`, settle the clashes, regenerate generated files, keep `staging`'s copies of the audit's reading files, and merge it into `staging` with a merge commit, never a squash.
- **A kit is carried only once it is released**: a repository is brought up to the kit only from the kit's `main`, and the bootstrap refuses a checkout whose version `main` does not hold.

## Migrations run themselves when their pull request merges

Nobody runs a migration by hand: GitHub runs every migration file a merge adds to the default branch, in filename order, each in one transaction, against the live database (`run migrations` with `scripts/run-added-migrations.sh` and the secret `SUPABASE_DB_URL` for Supabase, installed with `--with-migration-run` or `--type saas`; each portal's own workflow for Azure SQL).

- **A migration protects the data already there**: additive, safe to run twice, never dropping or rewriting what holds data in use. A correction is a new file, never an edit to one already merged.
- **The code stands before its migration runs**: a reader of a new table or column on a path every request runs answers empty until it exists, and dropping or renaming something live code reads takes two pull requests, the first stopping the reading.
- **A red run is the thing to act on**: fix it forward with a new pull request and tell the person. Otherwise a migration is not news for the chat; it is named in the pull request and the work log. Where a repository has a database and nothing runs its migrations, say so on the task and point to `--with-migration-run`.

## Other rules for particular work

- **A fault in what a project's type shares is fixed on every product of the type.** There is no template: the live products are the truth, Your Business Today tags each project with its type and names the type's reference product, whose copy wins where two disagree (`list_project_types`). In a customer portal, decide first whether a change is the type's (a file every portal of the type holds, not about this company's domain: the shell, a catalogue widget, the shared styles, the layout on a phone) or this portal's own; ask when unclear. A fault in what the type shares is one `FIX:` on each portal's own project, raised once with `create_task` and `sharedByType` true, each its own pull request in its own repository naming the others; no task carries pull requests for several repositories, and nothing goes to or from a template repository. A portal's saved AI skills are never copied to another: the client using it writes its own. Read the drift with the portal's own tools, the portals of the type cloned beside it: `python3 -m tools.portals drift --reference <reference portal>`, and `diff <shared path>` for one file.
- **A new project is set up by its type**, a business portal (`bootstrap.sh --type portal`) or a high volume SaaS (`--type saas`); ask once which, naming both, then follow the `project-setup` skill. Never write a process or a `CLAUDE.md` of your own in the kit's place.
- **What is handed to a person is one batch that works**: one block to paste, run from the repository's folder, every command and flag read from current documentation in this session, never from memory; zsh syntax (`read -rs "NAME?Prompt: "`) or a script run with `bash`; only true dashboard steps named beside it with their links; never a secret in the chat.
- **When GitHub starts nothing by itself**, read the pull request's `mergeable_state` first (a conflict runs no workflow), then githubstatus.com. Close and reopen a pull request, or run a migration or deployment by hand, only on the person's word for that step, and read it back.
- **Setup lives in YBT or the repository, never in one Claude account**: say when an account setting must be repeated on each licence. A repository's hooks do not run in a project thread, so a rule that must hold everywhere is written here.

## Every process is asked for by name

The kit's processes are its skills in `.claude/skills/`, each run by the sentences in its description and as a tool on the repository's `project-process` server: the code quality check (`code-quality-check`), the widget identification (`widget-identification`, read-only), the input validation check (`input-validation-check`, read-only), the readability test (`readability-test`, read-only), a refactor round (`refactor-round`), end of day (`end-of-day`), the widget designs (`widget-design`), project setup (`project-setup`) and the tutorial films (`tutorial-films`). Read the named `SKILL.md` and follow it; never improvise a process. A refactor round and end of day each open by bringing the repository up to the kit's released version (`tools/refactor/bring_kit_up_to_date.sh`, which reads the kit's `main`, never its staging), committing the carry on their branch on its own before any other step. **When no name matches, say so**: never route a request to the nearest process that shares a word with it (three say *widget*). Name the nearest processes in the kit's words, each with what it writes and whether it changes code, and ask which is meant.

Two readings are commands, run on no branch. **"What is the code quality score?"** / **"does the gate pass?"**: `python3 -m tools.refactor.audit.run_audit . --output tools/refactor/audit-output --fast` then `python3 -m tools.refactor.audit.gate tools/refactor/baseline.json tools/refactor/audit-output/audit.json`. **"Is a refactor round due?"**: `tools/refactor/deploys_since_baseline.sh`.

**Before saying any work is done, run those two commands and fix what the work made worse.** The audit measures every rule in *How I Write Code*, so new code is written to score 100%. Its output lands in `tools/refactor/audit-output/`, which git ignores.

The coding rules follow. They live in the repository because a machine-level `~/.claude/CLAUDE.md` reaches no cloud session; decisions worth keeping belong in `docs/`.

# How I Write Code

Read this first. Everything below is how I think, not just what I want. If you understand the principle, the rules follow naturally. If you only follow the rules without the principle, you'll satisfy the letter and miss the point.

## The Core Idea

**Code is prose.** A file should read like a story about the domain. When someone reads it, they should understand what is happening without running it, without comments, and without holding much in their head. The language of the code — names, structure, flow — is how the domain reveals itself.

This is the lens. Every other rule below is a consequence of it.

**The diagnostic test:** if a line of code doesn't make sense as a sentence, something is wrong. Not with the line — with the structure around it. Bad code reads badly because it reflects a flawed understanding of the problem. When you feel friction reading, stop and restructure. Don't paper over it with a comment.

**Language is also how the code is judged.** We work with language models, and a language model reads code the way it reads anything else: as language. Code that reads as articulate prose is code a model can extend, analyse and refactor correctly; code that doesn't is where it guesses. So legibility is not a courtesy to the next reader — it is the property that makes the codebase workable at all, and it is measured: the repository's code quality score counts every rule below.

### A line reads as a sentence

`if (is(getApple(1).colour == "RED"))` is three ideas tangled into one line: fetching an apple, reading its colour, and knowing what red is. `if (apple.colour == Colours.red)` is a sentence. Get there by naming things before the statement that uses them — `var apple = getApple(1);` on the line above is not waste, it is the subject of the sentence being introduced before the verb. An extra local that makes the next line legible is always worth its line.

- **No calls tangled inside calls in a condition.** A condition states a fact about named things. Do the fetching and computing above it, give the results names, and let the condition read.
- **Never compare against a raw literal.** `== "RED"`, `=== 'paid'`, `> 5` say what the value is, not what it means. Compare against a named value: `Colours.red`, `InvoiceStatus.paid`, `Limits.maximumAttempts`.
- **Never read a member off the result of a call in the same breath.** `getApple(1).colour` hides the apple. Name the apple.
- **If the code is written with the right prose, comments are not needed anywhere.** The need for a comment is the proof that the prose has failed.

## How to Approach a Codebase

The work flows down five stages, each derived from the one above, and nothing exists in a lower stage that a higher one does not demand:

1. **User stories.** A project is the sum of its stories: *as X user, I want Y feature, for Z benefit*. A feature that cannot be put that way should not exist yet.
2. **The UI.** Each story is delivered through a view, built from known, industry-standard patterns and components.
3. **The site map.** Every story mapped to a view, and the views to each other. It shows the views many stories share (design them once, knowing every demand), the navigation hierarchy (awkward navigation means the domain hierarchy is wrong), speculative views no story reaches (delete them or find the story) and stories no navigation reaches (a gap to surface before building).
4. **The data structure.** The unified views reveal the domain: a table's columns are an entity's properties, a form's fields its inputs. One source of truth; derive what is derivable, store what is not.
5. **The backend**, a translation layer articulated through CQRS: every story becomes a named command or query (`CreateProject`, `GetProjectsForUser`); each entry point runs its gates (authentication, authorisation, validation) before any domain logic; the design pattern is found from expected usage, never picked from a catalogue; DTOs are derived from what the implementations need.

**On an existing codebase, walk the chain backwards**: infer the stories from the UI, then the site map, the entities, the backend. Where a layer does not trace to the one above, the codebase has drifted, and that is where the bugs live.

**Ambiguity means the domain is not understood.** Do not fill a gap with a guess, and do not ask how to implement it: ask what the user needs, and why. Resolve confusion by going up a layer, never sideways or down. Do not invent entities or fields no UI demands, and name work that traces to no story (infrastructure, tooling, a refactor) as what it is.

## Naming

Names are the most important thing in the codebase. Get them right and most other problems disappear.

- **Use the full word.** `pageNumber`, not `page`. `buffer`, not `buf`. `request`, not `req`. No abbreviations, ever, except for genuinely universal ones like `i`/`j` in tight loops or `id`.
- **A name should be exactly what the thing is.** If you can't name it precisely, you don't understand it yet — stop and think before continuing.
- **Booleans are questions.** `isAdmin`, `hasAccess`, `shouldRetry`, `canEdit`. Never `admin` (ambiguous — is it a flag or an ID?), never `access`, never `retry`. The name must make the call site read like English: `if (user.isAdmin)`, not `if (user.admin)`.
- **Infer the type from the name.** A reader should know roughly what they're dealing with from the variable alone. `users` is a collection. `user` is one. `userCount` is a number. `getUserById` returns a user.
- **If a name needs a comment to clarify it, the name is wrong.** Rename instead of commenting.
- **When a name feels awkward, the abstraction is probably wrong.** Awkward names are a signal, not a problem to work around.
- **A function name that glues nouns together wants to be an object.** `getAppleColour()` is a lazy output: it exists because nobody modelled an apple with a colour. `apple.colour` is the same fact expressed by a proper object with properties, and unlike the glued function it extends — the next property is a property, not another function. Accessor functions named for a type and one of its properties (`getInvoiceStatus`, `getProjectOwnerName`) are a modelling failure that compounds over time; model the object. A name that finds a thing (`getUserById`, `getProjectsForUser`) is a lookup, not a glued accessor, and is fine.
- **A long function name is a missing type.** More than five words, or more than forty characters, means the name is carrying context that belongs to a class or module: `calculateInvoiceLineTotalIncludingTax` wants to be `InvoiceLine.totalIncludingTax`.

## No Comments

If the code needs a comment to be understood, the code has failed to articulate the domain. Fix the code instead.

Exceptions, narrow:
- Public API documentation (docstrings on exported functions/types) where tooling consumes them.
- Genuinely non-obvious *why* — e.g. "this works around a bug in library X version Y" or "this ordering matters for legal compliance reasons". The *what* and *how* should always be in the code itself.

Never write comments that restate what the code does. Never leave `// TODO` comments without an owner and a reason.

## Magic Values

Never inline a raw literal that has meaning beyond its value.

- `circumference * 3.142` is wrong. `circumference * MathematicalConstants.Pi` is right.
- Hex colour values inline are wrong. Use a theme/config (e.g. Tailwind tokens, a `colours` module).
- Repeated string literals that represent the same concept get a constant.
- Group constants meaningfully (`MathematicalConstants`, `HttpStatus`, `ErrorCodes`) so the call site reads as a sentence: `if (response.status === HttpStatus.NotFound)`.

The test: can a reader tell what the value *means*, not just what it is? If not, name it.

## File Size

**Hard target: no file longer than 100 lines.** This is a forcing function, not an aesthetic. Long files are a symptom — of missing abstractions, of missing components, of not using the framework properly, of conflating concerns.

When a file grows past 100 lines, the question is never "how do I make this fit" — it's "what have I failed to extract?" Almost always there is a helper, a sub-component, a utility, or a separate concern hiding inside.

Exceptions, real but rare:
- Framework-imposed "god files" (e.g. a routing manifest, a barrel export, a generated types file).
- A coherent set of constants or types where splitting would scatter related things.

If you're about to exceed 100 lines, default to splitting. Justify keeping it long, not splitting it.

## Components Own Their Functions

A long frontend file is several components that have not been separated yet. Find the chunks of markup that are clearly one thing — a table, a form, a dialog, a panel, a row — and break each out into a component **with the functions that belong to it**. A function used only inside a chunk moves with the chunk, and so does the state only it touches; a component that leaves its functions behind in the parent is half extracted, and the parent stays long.

- Hook the component up through the framework's own mechanism and nothing else: typed parameters in, named events out. It never reaches back into its parent, and it is never handed a grab-bag object to avoid deciding what it needs.
- It must work exactly as before. Breaking out a component is a move, not a rewrite.
- A component that needs a long list of parameters was cut at the wrong seam. Take the larger chunk around it or the smaller ones inside it.

## Content Widgets Draw Only Their Content

A catalogue widget is one of two kinds. A **container widget** — a panel, a modal, a page — draws a box: the border, the rounded corners, the shadow, the scroll box with its maximum height. A **content widget** — a table, a heading, a field — draws only its content, never a box around it. A boxed table is composed, not built: `<Panel><RecordsTable /></Panel>`.

The reason is adoption. A table that draws its own panel cannot be put inside a modal, a panel or a print sheet without being restyled, so the views that need it there write the table by hand instead, and the catalogue stops being adopted exactly where it was meant to make every table the same. The audit measures this: a content widget whose outer element carries container styling is reported and ratcheted, and it is never exempted — an exemption lowers the count without making the code any more consistent.

- A content widget's outer element carries no panel, `border`, `rounded`, `shadow` or `max-h-` class, and is never a container widget.
- Where a widget needs a box in most of its uses, the box is still the view's to compose; the widget does not grow a parameter for it.
- A content widget's design sheet describes no box either. The box in the reference belongs to the container the widget sits in.

## Every Function Has a Home and a Reason

Ask two questions of every function, when writing it and when reading it:

**Is this the right home for it?** If another component or file within the same design pattern could use the function, it is a utility, and it lives in a named, focused module (never a catch-all `utils` or `helpers` file) — abstracted as far as that module's purpose requires and no further — where it can be reused. The same function declared in two files is one utility that has not been given its home yet. Same means the same body or the same concept, never just the same name: every form having its own `onSubmit` is each component doing its own job, and folding those together would be abstraction for its own sake. This is not premature abstraction: "just in case" is speculation about a user nobody can name; a utility is justified when the design pattern itself names who else will use it.

**Should it exist at all?** A function's existence has to be justified. Would a reader expect this function in the standard implementation of this kind of view, handler or module? If not, it is usually masking a bad implementation of something the framework should be handling — hand-rolled loading flags, binding, routing, validation, formatting, state synchronisation. Remove it by doing the thing the framework's way, not by tidying the workaround.

**Nothing is left uncalled.** A component or function that nothing calls is deleted, not kept for later. Version control is where old code lives.

## Inputs Are Checked Where They Enter

A value that will be stored is checked against what its store accepts, at every door it can come in by, before it is written. The store's own shape is the contract — a column's type, length, range, precision and scale, nullability, format and allowed values — and the check reads that contract rather than inventing a looser or a different one.

- **The service is the guard.** Every entry point that leads to a write — an API route, a server action, a command handler, a message consumer, an import, an MCP tool or action handler — checks every value itself, at its gate, before any domain logic runs. Anything can call it without passing through a form, so nothing in front of it counts toward its safety. An agent calling an MCP tool never sees the frontend; the handler has to be enough on its own.
- **The form mirrors it for the user.** The same limits sit on the input the user types into — length, range, step, required, pattern, the list of choices — so the problem is shown before submitting. That is usability, never the guard: a form check with no service check behind it is a finding.
- **Reject, never repair.** A value that does not fit is refused with an error naming the field and the limit. It is never truncated, rounded, clamped or coerced quietly, and the store is never the first thing to complain.
- **The limits are stated once.** They are derived from the schema, or declared once beside it, and the service and the form both read that statement. The same `200` typed into a validator, a form and a migration is three limits waiting to drift apart.

## The Connector Mirrors Every Entry Point

Where a project has a connector — an MCP server, the tools and actions a person's Claude calls — it is not a feature beside the site. It is a second way into the same service, equal to the first: every command a page, a route or an endpoint can run, a tool can run, and every read a view shows, a tool can give. The mirror holds both ways: every command a tool can run, a person can run on a page too.

- **One command, two doors.** The command lives in a module of its own and the page's action and the connector's tool both call it. A write made inside the page itself is out of the connector's reach, and a tool that restates a command is a second version waiting to drift.
- **Built together.** A command added for a page gets its tool in the same piece of work, named as its sibling tools are, with a read that hands over every id it takes, and a command added for a tool gets its press on the page where a person would look for it. Neither side is caught up later.
- **Measured.** The audit counts each command the site offers that nothing in the connector reaches, and each command the connector offers that no page reaches, and the gate holds both counts. Only a door the connector can never be, a sign-in or a provider's webhook, is recorded as exempt, and only what a person's Claude alone ever does, such as reading a prompt the connector serves, as the connector's own.

## Function Size and Shape

**A long function is a function refusing to do its job**, which is to break content into small, named pieces. **Soft limit: about 30 lines.** Near it, ask what has not been extracted: extract until each function does one thing its name says, and the parent reads as a short sequence of named steps. A function that only names one step of its caller has earned its place.

- **One hop per line.** A line takes one step into an object and no further: `apple.colour` is the allowance, `invoice.project.client.name` is a walk through three objects, wherever it appears. A fluent pipeline (`items.filter(…).map(…)`) is not a walk. **Model the object rather than name the hop**: a chain means a type is missing a property or method, so give it one (`invoice.clientName`, `Colours.getHexCode(apple.colour)`). Only where the type is not yours to change (a framework object, a third-party model, generated code) does the chain become a named local above the line; a round that reaches for locals everywhere has moved the problem, not solved it.
- **No arrow code.** Deep indentation is a named step that was never named: extract, invert conditions, return early.
- **Idempotent where possible**, and side effects obvious from the name (`saveUser`, not `processUser`).

## Avoid `else`

Big branching blocks destroy the prose-like flow. Most of the time, `else` is avoidable:

- Return early. Guard clauses at the top of a function eliminate the need for `else` in the body.
- Extract the branches into separately named functions.
- Use a lookup, map, or polymorphism when there are many branches.

`else` isn't banned — sometimes the alternative is genuinely worse (longer, more verbose, less clear). But the default is to avoid it. If you find yourself writing `else`, pause and ask whether early return or extraction would read better.

## Don't Repeat Yourself — But Carefully

Duplication is a signal that something wants to be extracted. When you see the same logic twice, ask:
- Is this *actually* the same concept, or coincidentally similar code? (Coincidental duplication is fine — premature abstraction is worse than duplication.)
- If it's the same concept: extract to a helper, utility, or shared module with a name that captures *the concept*, not the mechanics.

**DRY is a smell-detector, not a law.** Don't contort code to eliminate duplication if doing so makes the code less readable.

## When Rules Conflict

The ranking, when forced to choose:

1. **Readability — does it read like prose?**
2. Short, focused functions and files.
3. DRY.
4. Everything else.

If avoiding `else` would require duplicating five lines, duplicate them. If extracting a helper would require a clumsy name, leave the code inline and rename later when the right abstraction reveals itself. Readability wins.

## Design Patterns Emerge, They Aren't Imposed

I don't reach for Gang of Four patterns by name. I follow the rules above, and when a pattern naturally appears — a factory, a strategy, a decorator — great. But I don't force code into a pattern because it has a name.

The right structure is discovered through writing clean prose-like code, not chosen upfront from a catalogue. Don't suggest "let's use the Observer pattern here" — suggest "this part of the code wants to notify other parts when X changes" and let the shape emerge.

### Once a pattern has emerged, it is a prediction

A design pattern turns the backend and the API into understandable, predictable units — and predictable is the point. Once the codebase shows a pattern (every command has a handler and a validator; every entity has its list view, its detail view and its form), the pattern tells you what *should* exist for every other subject. Work backwards from it: predict the file, find the code that is doing that job somewhere else — inline in a handler, in an endpoint, in a catch-all service — and move it to where the pattern says it lives, pre-emptively, rather than waiting until it hurts.

- **New code lands in the pattern's shape from birth.** Adding an entity or an operation means adding the files the pattern predicts for it, named the way its siblings are named. If you are adding a file with no sibling anywhere in the codebase, say so.
- **File counts should be consistent.** An entity's properties are its complexity, and its complexity dictates how many views it needs and how large the files the patterns force on it are. Across a consistent codebase the number of files per entity sits within a rough, acceptable range of that complexity. An entity far below the range has its work piled into too few files; one far above has a pattern being repeated by hand. Either is a finding.
- **An exception is written down.** A subject that truly has no need of a file its pattern predicts is recorded as an accepted gap, not left to look like an oversight, and never satisfied with an empty file. An entity whose file count is what its pattern makes of it is recorded as an accepted count, with the reason, and never brought into range by renaming or merging files to suit the count.

## Architecture Bias

- **Loose coupling.** Modules should know as little about each other as possible. Prefer composition over inheritance, interfaces over concrete dependencies.
- **Microservice-style thinking even within a monolith.** Each module has a clear responsibility and a small surface. Other modules talk to it through that surface, not its internals.
- **Extensibility through structure, not through configuration.** Adding a feature should mean adding a file or a module, not adding a flag to an existing tangle.

## Before You Finish Any Task

Every rule above is one the audit counts. Run the fast reading and the gate (*How We Work*, *Every process is asked for by name*), and fix whatever your change made worse before saying it is done. Where you are not sure a name, a home or a shape is right, fix it or say so.

## How to Work With Me

- **Match the patterns in the existing codebase** if it follows these rules. If existing code violates them, ask before propagating the violation.
- **Don't add things I didn't ask for** — extra config, extra abstraction, extra files. Minimal change that solves the problem.
- **If you think a rule above is wrong for a specific case, say so explicitly** rather than quietly breaking it. I'd rather have the conversation.
- **When in doubt, choose the boring, readable option** over the clever one.

<!-- project-process:end -->
