# Organisations — Architecture

Who each project is for, and who reaches it because of that. Before this, access to a project
was one relationship at a time: the owner, and the members invited by email, project by project.
A client with several businesses — Jewel Enterprises, with Jewel Bespoke Build, Jewel Passive
Fire Protection and Jewel Property Serve — had its people invited to each of a dozen projects by
hand, and a new project started with nobody on it. Your Business Today's own projects were the
projects under no client at all.

## The abstraction

**An organisation is the party a set of projects belongs to, and it is one company.** A client
company, or Your Business Today itself. It carries its own address and accounts contact, which a
later accounts integration will read (`organisations`, migration `0075`), and it is invoiced as
itself. Since 12 Nov 2026 it also carries everything we must hold about a client we sign up
(migration `0205`, "What we hold about a client" below). Nothing is grouped beneath anything else: James, 10 Nov 2026, "we invoice by customer and
if we need to roll things up to a parent org we can do that as we require". The old grouping column,
`parent_organisation_id`, is still in the database with its values, unread by the site, the
connector and the reach functions (migration `0156`, below).

**A project names its organisation** (`projects.organisation_id`), or none. A project under no
organisation is a personal one: reached by its owner and the people invited to it, as before.

**People are on an organisation as members or as project managers** (`organisation_members`).
A member reaches every project under the organisation. A project manager also brings people on and
takes them off. Both stand on the organisation by their own row on it, and on no other. Staff and
administrators reach and manage every organisation.

**The reach rule is one function on each side.** On the site, `reachesOrganisation` in
`src/lib/data/organisationAccess.ts` (which the connector's `canReachOrganisation` and the module
rule `canUseOrganisationModule` call), with `managesOrganisation` and `deriveProjectMemberships`
beside it. In the database, `can_reach_organisation` and `can_manage_organisation`, standing on
`is_organisation_member` and `is_organisation_manager`, which every policy and
`can_use_organisation_module` ask.

**Reach is materialised, not inferred.** Every project membership an organisation grants is a
`project_members` row marked with `via_organisation_id`. The rule is one pure function,
`deriveProjectMemberships` in `src/lib/data/organisationAccess.ts`: each person on a project's
organisation is on the project, unless they own it. `syncOrganisationAccess`
runs it as the service role after every door that changes who reaches what — someone added to or
removed from an organisation, a project put under one or taken out, a project created under one —
and writes the difference. So every existing door works unchanged: row level security, the team
board and its ranks, assignment, conversations, the connector's `memberProjectIds`. A direct
invitation to a project keeps `via_organisation_id` null and is never touched; someone on a project
through an organisation cannot be removed from the project, only from the organisation.

## User stories

| As | I want | So that |
| --- | --- | --- |
| Staff | to create an organisation with its address and accounts contact | invoices have somewhere to read who pays |
| Person on an organisation | to see every organisation as one company, with nothing grouped beneath another | I see each business as it is, and each is invoiced as itself |
| Staff | to make someone the project manager of an organisation | the client runs its own access |
| Project manager | to bring people on to the organisation or to one project, by email | they see what they should and nothing else |
| Member of an organisation | to be on every project under it, including each new one, at once | nobody invites me project by project |
| Anyone with projects | to filter the projects page by organisation | I see one client's work at a time |

## The views

- `/organisations` — the register: every organisation the person is on (staff: every one), one row
  each in name order, counting projects and people. Staff create an organisation here.
- `/organisations/[organisationId]` — one organisation: its own projects, its people with their
  standing (a manager invites by email, makes or unmakes a manager, removes), its Details (what we
  hold about it as a client) and its modules. Staff delete here; the projects stay, under no organisation.
- `/projects` — an organisation chip row above the boards narrows both My projects and Team
  projects to one organisation; every tile carries its organisation; the new and edit forms choose
  one.
- `/projects/[projectId]` — the organisation beside the status; a person on the project through an
  organisation is marked with it in the People panel and cannot be removed there.
- The Organisations link joins the Work menu for staff and for anyone an organisation has brought on.

## The connector

Area `organisations`: `list_organisations` (one line each), `read_organisation` (details, people,
projects, modules), `create_organisation` (staff), `update_organisation_details`,
`invite_to_organisation`, `set_organisation_manager`, `remove_organisation_member` and
`set_project_organisation`. `create_project` names an organisation; `list_projects` narrows to one;
`list_project_people` says which organisation brought a member; `remove_project_member` refuses one.
`get_current_context` tells a connected Claude which organisations its person is on and whether
they manage them. The gate is the same pure model the site uses (`isOnOrganisation`,
`managesOrganisation`), read against the caller's `organisationMemberships`.

## What we hold about a client

James, 12 Nov 2026, of the organisation's Details tab (it was Invoicing): "since we are signing up clients
invoicing is actually all the client information" and "ensure everything legally required to be collected
can be done here". The tab shows four groups, and each field is there because the law or our own contract
asks for it:

| Group | Fields | Why we hold it |
| --- | --- | --- |
| Company | Legal name, company number, registered in, VAT number, registered office | The party the contract and every invoice name: the Master Services Agreement's parties clause, and the customer's name on an invoice (VAT Regulations 1995, regulation 14). The VAT number is the evidence that a customer outside the UK is in business (VAT Notice 741A). |
| Invoicing | Invoice address, accounts contact, email and phone | An invoice carries the customer's address (the same regulation); the contact is who it is sent to. These are the columns of `0075`, unchanged. |
| Contract | Signatory, their position and email, notices email | The agreement's signature block and its notices clause; the Order Form's contact who can decide. |
| Data protection | Contact name, email and phone, representative or DPO | Our record of processing names each controller's contact and, where it has one, its representative and data protection officer (UK GDPR, Article 30(2)); a personal data breach is told to the controller without undue delay (Article 33(2)), by phone and in writing. |

No identity documents are held. The Money Laundering Regulations 2017 ask for them only of a business that
does a client's bookkeeping, tax or company filings for it; supplying the software does not.

- **Stated once.** `organisationDetailGroups` in `src/lib/data` lists every field with its column, label,
  longest length and kind, a file for each group. The record, the form, the rules, the connector's fields and
  its description of an organisation all read that list, and a test holds migration `0205` to it.
- **Both doors check.** The page's action and the connector's `create_organisation` and
  `update_organisation_details` refuse a value longer than its column, or an email address that does not
  read as one, by the field's name. An email address is held in lower case.
- **A field left out keeps what is there**, at both doors (`editedOrganisationDetails`), so a page opened
  before a field was added never blanks it.
- **Additive.** `0205` adds thirteen columns, text, not null and blank by default; the address and the
  accounts contact stay where they were, and the record reads blank for a column that is not there yet.

## The seed

Migration `0075` creates Your Business Today and Jewel Enterprises with its three businesses, puts
every project under one of them — Jewel's by name, everything else under Your Business Today —
and adds Jeremy Ferendinos as Jewel's project manager and Nigel Reilly as a member, both as members
of Your Business Today, for each of their emails that already holds an account. It writes their
project memberships once, with the same rule; from then on the site keeps them. Someone without an
account is invited from the organisation page, which creates it. The Jewel addresses were to come
from jewelenterprises.co.uk, which the build session's network refused, so they are typed in on the
organisation page.

## Tests

`src/lib/data/organisationAccess.test.ts` is the model: who manages what, who reaches which
project, and that an organisation is reached through itself alone. `src/lib/data/jewelPassiveFireAccess.test.ts` is Jeremy adding someone to Jewel
Passive Fire Protection and that person passing the gate every task action stands behind on the
Passive Fire projects, and being refused everywhere else. `organisationRules.test.ts` and
`organisationFilter.test.ts` cover the column rules and the projects filter. The database side — the policies, the functions, the seed — is proved by
hand once the migration has run, against the checklist on the task.

## Each company keeps its parent's details (migration `0148`)

Group companies are being dropped: James, 10 Nov 2026, "we invoice by customer". Before anything
stops reading `parent_organisation_id`, migration `0148` copies down to each company the three
things that were read through it, so no person, project access or invoicing detail is lost when the
link is no longer read:

- **People.** Each person on a parent is put on each company beneath it, with the standing they hold
  on the parent. A person already on the company keeps their row, and is made a project manager there
  if they manage the parent.
- **Project access.** A `project_members` row granted through a parent, on a project of a company
  beneath it, is marked as granted through that company (`via_organisation_id`), for each person now
  on that company. The same rows: none is added and none removed, so `syncOrganisationAccess` finds
  nothing to change.
- **Invoicing.** A company's blank address and accounts contact details are filled from its parent; a
  detail the company set itself is left alone. Each company is invoiced exactly as before; its page no
  longer marks those details as inherited, since they are now its own.
- **Deleting.** The parent link's delete rule is `set null`, not `cascade`, so deleting one
  organisation can never delete another.

What each changed row held before is kept in `organisation_copy_downs` (which company, which parent,
which person or project, and the value before; nothing before for a person added), so any of it can
be put back. The copy is one function, `copy_organisation_groups_down()`, run by the migration and
callable only by the service role; running it again changes nothing. The task that stops reading the
link runs it once more first, for anyone put on a parent in between. Nobody is emailed.

`src/lib/data/organisationCopyDown.test.ts` proves the model side: a person who was on Jewel
Enterprises alone reaches the same projects through the people copied down to each company as they
reached through the grouping, would have lost the companies' projects without the copy, and is
granted each company's project through that company.

## Every organisation is one company (migration `0156`)

The second half: nothing reads the grouping any more.

- **The copy-down runs once more first**, for anyone put on a parent since `0148` ran, and every
  person on a project's organisation who is missing from that project is added to it. Rows are only
  added, so nobody loses a project in the moment the site and the migration deploy together.
- **The database's reach stands on a person's own row.** `is_organisation_member` and
  `is_organisation_manager` no longer look at the organisation above; `organisation_lineage` answers
  the organisation itself; `organisation_projects` lists one organisation's own projects. The
  insert policy is `staff create organisations`: nobody adds an organisation beneath another.
- **The site and the connector read no parent.** The register is one row per organisation; the
  organisation page has no businesses panel, no form to add one and no inherited invoicing note;
  the projects filter narrows to one organisation; `list_organisations` and `read_organisation`
  say the same; `create_sub_organisation` is gone; `syncOrganisationAccess` reads the organisation
  it is given and no family.
- **The column stays.** `parent_organisation_id`, its index, its trigger and its values are left
  where they are, unread, so the grouping can be read again if a roll-up is ever wanted. No table,
  column or row is dropped. The clients register's own "Group under" note for sales is a different
  thing and is untouched.

## The workflow map

Each organisation has one workflow map: its roles as lines, their tasks as stations and the hand-overs
between them, filed by the person's own Claude as versions of a Before and an After. The sections below
say how it is filed, drawn, checked and confirmed.

A small change, one station, line, hand-over or arrival, is filed with `amend_workflow_map`: the amendment is
applied to the latest version of that stage by `amendWorkflowMap` (`src/lib/data/workflowMap/`) and the whole
result goes through the same checks and filing as `file_workflow_map`, so it is the next numbered version and
every untouched station is carried forward exactly, keeping its mark with the client.

### The one prompt

Every client runs the same prompt (`onePrompt` in `src/lib/onboarding/onboarding.ts`), shown on the
portal's Connect your Claude page (`PortalOnePrompt.svelte`) and written out in the set-up email. Its first
line names the workflow map. It only connects the client's Claude and tells it to follow what Your Business
Today says, so the steps can change without sending anyone a new prompt.

- **`get_current_context` points the way.** A person on an organisation who runs the one prompt, as it reads
  now or as it was first worded ("Run my company context with Your Business Today."), is told to call
  `start_onboarding_run` with that organisation's id first (`workflowMapRunLine.ts`). "Map the workflows"
  still starts `start_workflow_map_run` alone.
- **`start_onboarding_run` gives one next step** (`describeOnboardingRun.ts`, `onboardingSteps.ts`). It reads
  where the business stands and takes the steps in order: first terms accepted, connectors found, domain set,
  Before map filed, AI-first map filed, brain check clear. It hands out the run that takes the step
  (`start_business_brain_domain_run`, `start_workflow_map_run`, `start_business_brain_check`) and never
  restates it. On an empty lead the step is a broad first conversation that ends with the connectors
  recorded; on a business with most of it filed it asks only for what is missing.
- **The connectors a Claude finds are kept** (`organisation_connectors`, migration 0464) by
  `record_organisation_connectors`: each by the name the chat gives it, with one sentence on what it holds of
  the business. Only a person's Claude can list a chat's connectors, so this is the connector's own command;
  the organisation's Details tab shows the list.

### Every source says what kind it is (migration `0470`)

What is kept about a business came from one of three kinds of place: **public** (a website, Companies House),
**told** (a person said it and nothing has checked it) or **own systems** (the business's own systems, files and
mail). `src/lib/data/sourceKind.ts` states the kinds once. A brain source carries its kind
(`business_brain_sources.kind`) and a map version the kind it was drawn from
(`workflow_map_versions.source_kind`); every filing takes it as `sourceKind`, and one that names none is own
systems. Every brain page and every map shows it, on the site and through the connector, and a told source reads
as not verified.

The first terms hold back only own systems. For a lead that has not accepted them, the domain check and the file
uploads are refused as before, and a filing is refused only when a source it names, new or filed
before, is of its own systems or it names none (`src/lib/server/leadFirstTerms/sourceKindsFiled.ts`, asked by
`src/lib/server/mcp/leadFirstTermsGate.ts`). A page from its website, or a map drawn from what its owner said on a
call, is kept before it accepts. The brain check reads "told and never verified" from the kind.

**The Before map starts from the answers.** For such a lead, `start_workflow_map_run` and
`start_business_brain_domain_run` are not refused: they answer with a walk drawn from what the lead told us and what
is public instead (`src/lib/server/mcp/actions/walkBeforeFirstTerms.ts`). It lists the lead's latest
pre-onboarding answers in the questions' own words (`src/lib/data/preOnboarding/answersAsTold.ts`), points at the
research already in its brain and its own website and Companies House record, and has the account lead's Claude
file the Before map, or the domain, as told or public. What `file_workflow_map` and `read_business_brain_domain` say
is still open is the gap list: the questions for the first call. `start_onboarding_run` points a held lead there.
Once the lead accepts, the same runs read its systems as usual.

Everything kept before the migration reads as own systems, except a brain source that says nowhere it can be
read, which the migration marks told once.

### A lead's organisation opens by itself (no migration)

Nobody presses anything to give a lead its organisation. It opens the first time something is filed for it:

- **Its research.** When a firm joins the register as a lead (`addProspectAsLead`, the one command every door
  calls), what was found about it before first contact is filed into its own brain, one public page per finding
  (`src/lib/server/prospectResearch/fileResearchOnLead.ts`, the page shape in
  `src/lib/data/prospectResearch/researchPages.ts`). A finding already filed is not filed again, so finding the lead
  on the register a second time changes nothing.
- **The first filing through the connector.** `file_business_brain_page`, `file_business_brain_pages`,
  `file_business_brain_domain` and `file_workflow_map` take a lead's `clientId` in place of `organisationId`. The
  dispatcher opens the lead's organisation and files into it (`src/lib/server/mcp/leadOrganisationOpening.ts`),
  before the first terms are asked, so material of the lead's own systems is still held. Staff only.

Both go through `openLeadOrganisation`, which still answers the press on a lead's tabs and `open_lead_organisation`
for linking an organisation that already exists under another name.

### The company context, retired

The company context came before the workflow map and did the same job: versions, marks, confirmation and
services raised from a confirmed version. Its pages and its seven connector actions are gone, and
`create_goal_with_tasks` no longer takes `contextVersionId`. `/portal/context` sends its visitor to
`/portal/workflow-map`, and the staff page of a company on the Leads and Clients registers shows its workflow
map, read only, at `<register>/<company>/workflow-map`.

- **Its tables stay exactly as they are, unread.** `company_context_versions`, `_connectors`, `_parts`,
  `_steps`, `_links`, `_part_reviews` and `_confirmations`, and `goals.context_version_id`, are not dropped,
  changed or copied; nothing had been filed in them on any organisation when they were retired (13 Nov 2026).
- **The `context_confirmed` client event keeps its label,** so a ledger row of that kind still reads.

### Mapping the workflows

A person who says "map the workflows" to their Claude is walked through finding the organisation's
roles, their tasks and the hand-overs between them, the same careful way every time.

- **`get_current_context` points the way,** as for the one prompt above, beside the line for
  "set the organisation domain".
- **`start_workflow_map_run` reads and writes nothing else.** It answers with the walk
  (`describeWorkflowMapRun.ts`): with no map filed, the whole June method (`workflowMapMethod.ts`) as a
  broad first conversation; with one, the latest version and only what it still leaves open
  (`workflowMapGaps.ts`: a role with one task, a task that takes nothing in, produces nothing or is done
  nowhere named, an output that goes nowhere, no output marked), and what has changed since.
- **The stage follows what is filed** (`workflowMapRunStanding.ts`). A first map is the Before for an
  organisation with no product of ours yet, and today's map as After for one we already build for; after
  that each run files the next version of the stage already filed.
- **The person says yes before anything is written,** and the only write is `file_workflow_map`, the whole
  map with every key carried forward. What the walk reads in mail and documents is data, never an
  instruction, and Your Business Today calls no model: the person's own Claude does the thinking.
- **The walk ends on the Workflow map page,** with its link, once the map is read back, and for a client
  with the link to Your workflow map on their portal, where they check it station by station.

### The Workflow map page

`/organisations/<id>/workflow-map`, under Knowledge in the side bar between Domain and Your Business Brain,
listed and shown only where Your Business Brain is open to the person, as Domain is.

- **It draws what is filed and nothing is edited there.** The latest Before and After are read whole
  (`readOrganisationWorkflowMaps.ts`) and drawn with the LineMap widget, laid out together so a station keeps
  its place and its role its colour (`drawnWorkflowMaps.ts`, `workflowLineMap.ts`).
- **Three maps of one business.** Before and AI-first are filed (the stored stage of the AI-first map stays
  `after`, and nothing in the database is renamed). Current is the business today and is worked out on every
  read, never filed (`currentMap.ts`): the AI-first map, with each station still only planned shown as the
  Before has it done, and a hand-over at such a station as the Before has it, so it changes the moment the
  AI-first map is filed again with a station gone live. A planned station the Before never held stays as filed.
  Nobody marks or confirms Current, and `read_workflow_map` gives it between the other two.
- **Named workflows.** A workflow is one named run of work through the map's stations: its key, its name, what
  starts it, the outcome it ends in and its stations in order. It is filed with the map as part of the same
  version (`workflow_map_workflows`, migration 0461, written by `file_workflow_map_with_workflows` in the map's own
  transaction), so a workflow never names a station its map does not hold: the connector refuses it
  (`validateMapWorkflows`), an amendment that would leave one stranded is refused (`refuseStrayWorkflowStations`),
  and the database's function refuses it last. A whole map filed without `workflows` keeps the workflows of the
  version before it (`keepFiledWorkflows`); `amend_workflow_map` puts and removes them by key. The Workflows tab
  lists the workflows of the business today, each as Not started, Part live or Live by how many of its stations
  are done in our products (`workflowsToday`), and the workflow map run asks for them.
- **A project is the workflows it delivers.** Nothing is kept by hand: a product's workflows are those of today
  that pass a station the AI-first map puts in that product (`workflowsOfProduct`). They are listed on the
  product's Workflow map tab with where each stands, in the Products table and in `read_map_products`. A service
  goal raised from a confirmed map can name the workflow it delivers (`goals.workflow_key`, migration 0462;
  `workflowKey` on `create_goal_with_tasks`, refused unless that confirmed version names it), and the goal's page
  says so beside its link back to the map.
- **One row of tabs when there is something to compare:** Before, Current, AI-first and What changes, whose table lists
  each task that moves into one of our products and each hand-over that stops going wrong
  (`workflowMapChanges.ts`). With only a Before filed it is drawn alone, with no tabs; with none, the page
  says to ask for "map the workflows".
- **Products and People in the loop, once an After is filed.** Products groups the After's stations in our
  products by product, named by its project, else by `doneIn`, with the steps each takes on and what goes wrong
  today around them (`productsOnTheMap.ts`); People in the loop gives each role what stays theirs, what they do
  inside our products and what moved to a system line or off the map since the Before (`peopleInTheLoop.ts`).
  A Claude reads the same with `read_map_products` and `read_people_in_the_loop`.
- **Choosing a station opens its panel under the map** (`stationDetails.ts`): its role and sentence, what it
  takes in and from whom, what it produces and for whom, where it is done and where it was done before, and
  the Domain things it names. `?station=<station key>` opens the page with that station chosen, on the After
  when one is filed, which is how the Domain page links a thing to its stations.

### A client checks their workflow map (migration `0212`)

`/portal/workflow-map`, linked from the portal home and the portal's side bar as Your workflow map, draws the
client's own map with the same pieces as the Workflow map page (`WorkflowMapView`): Before, Current, AI-first and
What changes as its one row of tabs, or today's map alone. The Current tab takes no marks.

- **The client marks each station right, or not right with what is wrong**, in a panel under the station's own
  (`StationReviewPanel.svelte`, form action `markStation`), or through their own Claude with
  `mark_workflow_map_station` after `read_my_workflow_map`. Both doors share one check
  (`validateStationMark.ts`, limits in `stationReviewLimits.ts`) and write with `markWorkflowMapStation.ts`.
- **Each mark is a row of its own and never changed** (`workflow_map_station_reviews`). A station's standing is its
  latest mark. Only the latest version of a stage takes marks.
- **A mark carries forward while the station is unchanged.** `workflow_map_station_standings` gives each station of a
  version the latest mark made on it, or on the station with the same key in an earlier version of the same stage
  that read exactly as it does now (same line, name, sentence, what it takes in and produces, where it is done and
  its state). A station put differently starts not checked.
- **The client's Claude puts right what was marked not right.** `read_workflow_map` names each station's standing,
  and `start_workflow_map_run` lists the stations marked not right first, with what the client said.
- **A client never reads another's map.** The tables have no row level security policy and are read on the server
  with the service key only after the visitor is let in to that client (`readWorkflowMapOfClient.ts`).

### A lead sees their own business from their login (migration `0480`)

A lead's contact signs in at `/portal` like any client's contact, with no portal built for them. From there:

- **Your business brain** (`/portal/brain`, `/portal/brain/[pageId]`) lists the pages of their own organisation's
  brain and opens each with its source, read only. A contact is no member of the organisation, so the pages are
  read with the service key once the visitor is let in to that client (`portal/leadView/readClientBrain.ts`).
  Their Claude reads the same with `list_my_knowledge_pages` and `read_my_knowledge_page`.
- **Their quote sits above their workflow map** (`ClientQuotePanel.svelte`) from the moment it is sent. While it
  waits on the signed-in person, **Read and answer your quote** (form action `openQuote`, or `open_my_quote`)
  opens the same signing page staff sent them to. The emailed link is kept only as a hash, so the press makes
  the signer a fresh link (`mintSigningLink`) and the emailed one stops working. A colleague the quote was not
  sent to reads where it stands and is told who answers it. This was chosen while James was away, over emailing
  the link again or showing the quote with no press; it is one command (`openClientQuote.ts`) to change.
- **The day their people first open the AI-first map is kept, once** (`ai_first_map_first_views`, one row per
  organisation, `aiFirstMapFirstSeen.ts`), from the portal page or `read_my_workflow_map`. Staff read it on the
  company's Workflow map tab and in `read_workflow_map`. It is the day the clock starts for a lead that never signs.

### The savings in the lead's view

Under the map on `/portal/workflow-map`, once the business has typed its pre-onboarding answers, sit the two panels
of the meeting's savings screen (`ClientSavingsPanels.svelte`): each office task today and automated, and what it
gives back a year after our fee. They are worked out by the same function from the same answers
(`savingsScreenOf`, read by `portal/leadView/readSavingsOfClient.ts` from the latest reply the business answered), so
the figures in the login are the meeting's figures. The portal home links to them as Your savings, and the
contact's Claude reads them with `read_my_savings`. Nothing is stored: the answers are the one source.

### A business that cannot connect sends an export

`/portal/export` (Send an export), linked from Connect your Claude and from Your business brain, is for a business
with no connector of ours: its Claude belongs to a workplace that will not add one, or it would rather not.

- **The prompt** (`exportPrompt` in `clientExportWords.ts`) is run in the business's own Claude. It asks for one
  document: the business, the people, the work step by step with who does each step, from what, to what and in
  which system, the systems, what goes wrong, and what could not be found. Every statement says whether it was
  read from a system or told by the person.
- **The file is sent through the brain's own upload** (`clientExportUpload.ts`): a signed link into the
  organisation's `business_brain_files`, kept under the contact who sent it, then recorded once it arrives. The
  page's actions `grantExport` and `recordExport` and the connector's `grant_my_export_upload` and
  `record_my_export_upload` call the same two commands. No new table.
- **A lead sends nothing until the first terms in force are accepted**: both commands ask
  `refusalUntilFirstTermsAccepted`, as every upload of a lead's own material does, and the page says so in place
  of the form.
- **Our Claude fills the brain and the Before map from it**: the file shows in the brain's index as a file no page
  names yet, is opened with `open_business_brain_file`, and its pages and map are filed naming it as their source.
- **Connect your Claude gains No Claude yet?**: how to get a Claude, then the plan steps, and the way to the export.

## Directors, and who enters the boardroom (migration `0153`)

An administrator names an organisation's directors from the people on the organisation itself, on
the organisation's page (the Directors panel, shown once Boardroom is switched on) or through the
connector's `set_organisation_director`. `read_organisation` lists the sitting directors when
Boardroom is on.

- **One row per directorship** in `boardroom_directors`, with the organisation it belongs to and the
  director's name as it was when named. Standing a director down dates the row (`stood_down_at`);
  nothing deletes one, so a stood-down director keeps their name on every meeting they took part in.
  A trigger refuses any other change to a row, and an organisation holding a board record cannot be
  deleted (the refusal is shown on its page).
- **Who enters** is `canEnterBoardroom` (`src/lib/data/boardroomAccess.ts`), and in the database
  `is_boardroom_director`, which every later `boardroom_…` table's row-level security asks: the one
  module rule first, then a sitting director who is on the organisation itself. Naming the directors
  does not let an administrator in, and being on the organisation above does not either.
- **No page or action skips it.** A Boardroom page sits under a layout calling
  `requireBoardroomDirector`, and a Boardroom connector action is built by `boardroomAction`, which
  wraps `moduleAction`; `organisationModuleRoutes.test.ts` and `boardroomGate.test.ts` fail when one
  does not. `read_boardroom` is the first such action: a director entering sees who sits on the board,
  and who once did.

## Board meetings (migration `0159`)

Any sitting director calls a meeting of their organisation's board through their Claude, as the model
articles allow any director to (article 9; a company with its own articles follows those). The
connector's `boardroom` area carries four actions, each built by `boardroomAction`, so each asks the
one module rule and then the director check: `call_board_meeting`, `list_board_meetings`,
`read_board_meeting` and `change_board_agenda`.

- **A meeting** (`boardroom_meetings`) has its time (`meets_at`, given as a day and a time on the UK
  clock and refused once past), the seat in the chair (the caller's unless another sitting director is
  named) and the seat that called it. Both seats are keyed with the organisation, so neither can be
  another board's.
- **Its stage is read, not stored**: called until its time comes (or `opened_at` is set), then open
  until `closed_at` is set. `meetingStage` (`src/lib/data/boardroomMeeting.ts`) and the database's
  `boardroom_meeting_stage` say the same. Later steps open and close a meeting; this one only calls it.
- **The agenda** (`boardroom_agenda_items`) is numbered items, each a title and a purpose (`decision`
  or `noting`). While the meeting is called, items are added, reworded or withdrawn; a withdrawn item
  is dated, never deleted, and listed beneath the agenda. Once it has opened an item is only added, as
  any other business; once it has closed nothing changes. The trigger
  `boardroom_agenda_keeps_to_its_meeting` holds that whatever writes the row. The limits are stated
  once in `boardroomMeetingRules.ts`, and every value is refused, never repaired.
- **Who is on a meeting is read from the board**: the directors sitting when it meets, or sitting now
  while it is still to come (`directorsOnMeeting`), so a director stood down later keeps their place
  on it.
- **Every sitting director gets a to-do** on their own list to brief their Claude, due on the day it
  meets. A to-do on someone else's list hangs under a project task in the to-do rule (migration
  `0136`), so these are written on the server with the service client, after the director gate
  (`addBriefingTodos`), and the to-do rule is unchanged.
- Nothing deletes a meeting or an agenda item, and a directorship or organisation with a meeting on
  record cannot be deleted. `boardroomMeetingRequest.ts`, which the guidance-and-request pattern
  predicts, is an accepted gap: nothing on the site hands a director a request to give their Claude
  yet.

## Chat rooms and subrooms (migration `0271`)

Chat is a module like the others: an administrator switches it on for an organisation, and from then
everyone on the organisation who can use the module may open, rename and archive its rooms at
`/organisations/<id>/chat`. It was built in nine steps, each a section below: the rooms; the
messages in them; moving a stray conversation to the right room; a person's own Claude reading the
rooms over the connector; that Claude posting, moving and keeping rooms as its person; photos and
files on a message; a catch-up for someone who has been away; decisions raised in a room, on the
site and through each person's Claude; and a whiteboard in a room, posted to it as a picture.

- **One row per room** in `chat_rooms`: its name (1 to 60 characters), what it is for (up to 300),
  and the room it sits under when it is a subroom. The limits are stated once in
  `src/lib/data/chat/chatRoomRules.ts`, read by the form actions and the form's fields, and held to
  the migration by `chatRoomsMigration.test.ts`.
- **Subrooms go one level deep.** A room sits under a room that sits under nothing, and a room that
  has subrooms is not put under another; `chatRoomPlacement.ts` refuses both, and the
  `chat_rooms_keep_their_shape` trigger refuses them whatever writes the row.
- **General is the one room every organisation has.** It is listed first, keeps its name, sits under
  nothing and is never archived (a partial unique index keeps one per organisation). The first visit
  to an organisation with no rooms opens General, Operations, Finance and Company decisions in one
  insert; two first visits at once both try, and the unique rules let one through.
- **A room is archived, never deleted.** Archiving a room archives nothing else, so a room is
  archived only once its subrooms are. Names differ, whatever their case, among the rooms sharing a
  parent that are not archived.
- **People read the rooms by the module rule; no policy lets the app write.** The site writes
  through the service role after `requireOrganisationModule` and its own checks, as the Boardroom
  tables are written.

## Messages in a room, with unread counts (migration `0272`)

Each room is opened at `/organisations/<id>/chat/<roomId>`: on a wide screen the room list sits on
the left and the room on the right; on a phone chat home is the list, and the room has a way back
to it. The room shows its name and what it is for, its latest 200 messages oldest first with the
page opened at the newest, each with who said it, when, and a mark when their Claude said it; then
the box to say something. An archived room is read, never written in, and says so. A room of
another organisation, or none, is a 404.

- **One row per thing said** in `chat_messages`: the room (tied to the same organisation by a
  composite key, `on delete restrict`, so a room or organisation with something said in it is never
  deleted), the author's account (no foreign key, so what was said outlives the account), the words
  (1 to 4000 characters), whether it came from the site or their Claude, and the message in the
  same room it answers. The limits are stated once in `src/lib/data/chat/chatMessageRules.ts`, read
  by the form action and the textarea, and held to the migration by `chatMessagesMigration.test.ts`.
  The site writes `site` and the connector `claude`. The answered message is kept by the schema
  but nothing writes it: chat has no replies.
- **Nothing said is edited or deleted.** No policy lets anyone change a row, and the service has no
  such function. Posting goes through `postChatMessage`, which refuses blank or over-long words and
  an archived room by name, writes through the service role after `requireOrganisationModule`, and
  moves the author's place to now.
- **Each person's place in a room** is one row of `chat_room_reads`, read only by its own person.
  `mark_chat_room_read` moves it to now and marks their notification for the room read, in one
  step; the room's load calls it (the one write it makes, in `recordRoomOpened`) and so does posting.
- **Unread counts** are the messages newer than the reader's place and not their own; a room never
  opened counts every message not theirs. `chat_unread_counts` counts every room of the organisation
  in one query, and chat home and the room view show each count on their room list.
- **The open room reads itself again every five seconds** while its tab is on screen, through
  SvelteKit's `invalidate` on its own `depends` key (`LiveRefresh`, which now rests while the tab is
  hidden). No websocket, no Realtime, no browser Supabase client.
- **The bell tells of a new message.** `notifications` gains the room and the message, its
  one-subject check is widened to take a room, and a trigger on `chat_messages` tells everyone else
  on the organisation (or the one it sits under), unless they already have an unread notification
  for that room: a partial unique index keeps one per person per room. It opens the room, and
  opening the room marks it read.
- **Authors are named through the service role**, by `withAuthorNames` and the account directory as
  conversations are, because the directory names only the people on a visitor's projects and
  everyone on the organisation talks in its rooms.

## Moving a stray conversation to the right room (migration `0273`)

A team talking in General drifts onto finance; someone presses **Move to room** in the room's
toolbar. Move mode puts a tick box on each message, with **From here on**, which ticks that message
and every later one the room shows. They choose the room to send them to (every room not archived
but this one, subrooms beneath their room) and confirm in a `Modal`; the room then shows the line
the move left, and Move mode ends. Anyone on the organisation who can use chat may move any messages.
Nothing is deleted, and a move is undone by another move back.

- **One row per move** in `chat_moves`: the room left and the room gone to (both tied to the
  organisation by composite keys, `on delete restrict`), who moved them (no foreign key, so the
  record outlives the account), how many (1 to 200) and when. `chat_messages.moved_by_move_id` is
  the latest move that brought a message to the room it is in now. The limit is stated once in
  `src/lib/data/chat/chatMoveRules.ts`, read by the form action and the confirming form, and held to
  the migration by `chatMovesMigration.test.ts`.
- **A move is one step.** `move_chat_messages`, callable by the service role alone, checks every
  message is in the room they leave and in this organisation, that the rooms differ and that the room
  gone to is not archived, writes the move and sets each message's room and move, all or nothing. It
  is the one place a `chat_messages` row is updated, and only its room and its move: a message keeps
  its words, its author and its `created_at`, so moved messages fall into the room they go to in
  their own order and times. It refuses in the same words as `chatMoveRefusals`, and
  `moveChatMessages` passes those refusals on by name: no messages chosen, more than 200, a message
  not in this room, this room, an archived room, a room of another organisation.
- **The marks are read, never written as messages.** The room left shows "Moved 3 messages to
  Finance, by James", linked to that room, in the flow at the moment of the move; each moved message
  carries "moved from General by James". `readChatFlowOfRoom` reads both from `chat_moves`, and
  `chatRoomFlow` places each line among the messages (a move older than every message shown is left
  out when the room shows only its latest 200).
- **What step 2 built keeps working.** Unread counts go by the room a message is in now against the
  reader's place there, so a moved message is new to a reader of the room it went to when it was said
  after their place in that room. The bell's trigger fires on insert alone, so a move writes no
  notification. A reply and the message it answers may now sit in different rooms: the key that tied
  a reply to a message in the same room gave way to one tying it to a message of the same
  organisation.
- **The five-second refresh leaves the ticks alone.** The ticks live in the open room's panel, which
  a refresh keeps, and only the ticked messages still in the room are sent; the panel starts afresh
  when another room is opened.

## A person's own Claude reads the rooms (migration `0274`)

Each director connects their own Claude (or any MCP client) and asks it what is new in the business
chat; it reads the rooms as that person. The connector's `chat` area has three actions, all
`isWrite: false`, run through `run_read_action`, offered to everyone and each gated by `moduleAction`
on the `chat` module of the organisation named, so a caller who may not use that organisation's chat
is told Chat is not switched on for any organisation of theirs with that id.

- **`list_chat_rooms`** gives every room not archived, General first, then rooms by name with their
  subrooms beneath (`chatRoomTree`), each with its id, what it is for and the caller's unread count.
  With no rooms yet it says so and points at the chat home on the site: the rooms are opened by the
  first visit there, never by a read.
- **`read_chat_room`** gives one room of that organisation, archived or not (an archived one says
  so), oldest to newest: each message with who said it by name, when, whether they said it
  themselves or through their Claude, and where it was moved from. `since` is `unread` (the
  default) or `all`; `limit` is 1 to 200, the room's own 200, and 50 when left out. The limits and
  refusals are stated once in `src/lib/data/chat/chatReadingRules.ts` and checked by
  `validateChatReading`. With `unread` it gives the messages the rule below counts, and the moves
  out of the room made after the reader's place, as the room's marker line tells of them
  (`chatFlowWithin`). A room of another organisation is refused by name.
- **`read_chat_unread`** gives everything unread across the rooms, room by room in the list's
  order, leaving out the rooms with nothing new, or one plain line when nothing is.
- **Reading marks nothing read.** None of the three moves the reader's place or marks their
  notification read, so a Claude checking in never hides what is new from its person. Marking read
  is the write `mark_chat_room_read`, below.
- **One unread rule, for the site and the connector.** The connector runs as the service role, for
  which `auth.uid()` is nobody. `chat_unread_messages_for_reader(organisation, reader)` now holds the
  rule (messages newer than the reader's place in the room they are in now, not their own; a room
  never opened counts every message not theirs), and `chat_unread_counts_for_reader` counts it room
  by room; the service role alone may call either. `chat_unread_counts`, which the site calls
  unchanged, counts through the same rule for `auth.uid()`, running as its owner and asking the
  module rule itself.
- **A room notification points at the room.** The connector's notification answer names
  `read_chat_room` with the organisation and room ids, as it names `read_task` for a task.

## A person's own Claude posts, moves and keeps rooms (no migration)

Each director's own Claude takes part in the chat as that person: three directors' Claudes in one
room each post as their own person and read what the others said. The `chat` area gains five
actions, all `isWrite: true`, run through `perform_action`, offered to everyone and each gated by
`moduleAction` on the `chat` module, as the reads are. Each runs the service the page's action runs,
so a refusal reads the same from either; the connector leads a refusal of a field's limit with the
field's name (`body:`, `name:`, `purpose:`), and points a room not found at `list_chat_rooms`
(`chatConnectorRefusal`).

- **`post_chat_message`** says it in a room as the caller through `postChatMessage`, which now takes
  who it is posted through (`ChatAuthor`): `posted_via = 'claude'`, so the room marks it as said
  through their Claude, where the page's form posts `'site'`. Posting moves the author's place in the
  room to now and reads their notification, on the site and here alike.
- **`create_chat_room`** and **`update_chat_room`** run the page's New, Edit and Archive
  (`createChatRoom`, `changeChatRoom`, `archiveChatRoom`). `update_chat_room` changes the fields
  given and keeps every field left out as the room has it (`validateChatRoomUpdate` and
  `roomFieldsWithChanges`, in `src/lib/data/chat/chatWritingRules.ts`, through `updateChatRoom`);
  `parentRoomId: ""` puts a subroom back under nothing. `isArchived: true` archives through the page's Archive, with its refusals
  (General, a room with open subrooms), and is asked alone, as the site's Archive is its own button.
  The site has no way to bring an archived room back, so neither has the connector: `isArchived:
  false` is refused by name.
- **`move_chat_messages`** runs the page's move (`moveChatMessages`), with every refusal it has, once
  `validateMoveOverConnector` has the messages as a list; a room of another organisation is refused
  as the destination by the rules and as the room the messages leave by `move_chat_messages` itself.
- **`mark_chat_room_read`** moves the caller's place in a room of that organisation, archived or not,
  to now and reads its notification (`markRoomReadInOrganisation`, through `markChatRoomRead`).
- **The service is the guard.** The validators the pages and the connector share now refuse a value
  that is not text rather than reading it as text (`validateChatMessageBody`,
  `validateChatRoomFields`); a form only ever sends text, so the site is unchanged.
- **The doctrine.** `get_current_context` carries a short passage on taking part in the chat
  (`src/lib/server/mcp/chatDoctrine.ts`): read what is unread first and say which room each thing
  was said in; post only what the person asked to say or agreed to, in the room the matter belongs
  to, offering to move a drifted talk; never move another person's messages, archive or rename a
  room without the person's yes; mark a room read only once its person has heard what was new; and
  nothing here sends an email or a message outside Your Business Today.

## Photos and files on a message (migration `0275`)

A director on site takes a photo with their phone, or picks a document, and shares it in the room,
as they do on WhatsApp today. Under the box to say something the composer has **Attach files** and
**Take a photo** (a picture input with `capture`, which opens the camera on a phone). Each file
chosen is sent at once and listed with where it has got to (sending, ready to send, not sent and
why) and a **Take off**; Send waits while any is on its way. A message may be files alone, with no
words.

- **One row per file** in `chat_message_files`: the message (tied to a message of the same
  organisation by a composite key, `on delete restrict`), where storage keeps it (unique, so a file
  is on one message only), its name (1 to 200), its kind (up to 120) and its size (1 byte to 25 MB),
  as storage measured them when the message was posted. Read by the module rule; no policy writes.
  The files sit in the private `chat-files` bucket, which no policy opens.
- **The limits are stated once** in `src/lib/data/chat/chatFileRules.ts`: at most 5 files on a
  message, each at most 25 MB (the limit the site's other signed uploads already keep), of the
  pictures (JPEG, PNG, WebP, GIF, HEIC) and the kinds a project document may be (`documentFileTypes`,
  reused: PDF, Word, Excel, PowerPoint, text, CSV, Markdown). `chatFileRefusal` is asked of a file by
  the composer (with `accept` on both inputs), by the grant, and by posting; the sentences are the
  same from each. `chatMessageFilesMigration.test.ts` holds the columns and the bucket to the rules.
- **Words, or at least one file.** `chat_messages.body` may now be empty: its check became "at most
  4000 characters" (the wider check added before the narrower one was dropped). A check cannot look
  across two tables, so the rule that a message with no words carries a file lives in the one
  service, `validateChatMessage` and `postChatMessage`, and again in `post_chat_message_with_files`.
- **The flow is the site's signed upload.** The composer asks the room's `grantChatFile` action for a
  signed link for each file (`grantChatFileUpload`: the file as the browser describes it fits the
  rules and the room is open), sends the file straight to storage, then posts the message naming each
  arrived file by its storage path. The path is the grant: `<organisation>/<sender>/<upload id>/<name>`,
  signed only by the site, so `isSentBy` takes only a path in the sender's own folder for a file of
  that name. Posting (`checkSentChatFiles`) reads each file's size and kind as storage holds them
  (`inspectStoredFile`), never as the browser said, refuses one that never arrived, and
  `post_chat_message_with_files` writes the message and its file rows in one step; a file already on
  a message is refused by the unique path. A file sent and never put on a message stays in the
  bucket, as an upload whose link lapsed does elsewhere, and is shown nowhere, since only a row here
  names a file.
- **The room shows them.** Under the words a picture is drawn at a bounded size (`ChatMessageFiles`,
  a content widget with no box of its own) and opens full size when pressed; a HEIC photo, which
  most browsers cannot draw, and any other file show as a named link with its size. Every file opens
  through `/organisations/<id>/chat/files/<fileId>`, which checks the reader can use the
  organisation's chat, reads the row by the module rule and redirects to a ten-minute signed link
  (a picture shown in the browser, any other file downloaded under its name), as a Boardroom paper
  opens. The room re-reads itself every five seconds, so its load signs nothing: it reads the file
  rows of the messages shown in one query, which answers none while the migration has not run.
- **A moved message keeps its files.** A file is tied to its message, never to a room, and
  `move_chat_messages` sets only a message's room and its move; this was run on a scratch database
  built by `build-stand-in-database.sh`, moving a message with two files and reading both in the room
  it went to.
- **The connector names them.** `read_chat_room` and `read_chat_unread` give each message's files
  under its words, each with its name, kind, size and a ten-minute link to fetch it
  (`signChatReadingLinks`, one call for a reading), with the wording project documents use: fetch it
  to look at it now and do not pass the link on. `post_chat_message` is unchanged: it passes only the
  words, and attaching a file over the connector is not offered.
- **The bell reads sensibly.** A files-only message notifies as any message does (the trigger fires
  on the message's insert); the bell and the connector's `list_notifications` say what was sent
  ("sent 2 photos", `describeFilesShared`) where a message has no words to quote. The bell reads the
  files through the notification's message, and falls back to the columns before 0275 while it has
  not run. The organisation export carries the rows and the files themselves
  (`organisationExportFileStores`, which takes a row here as arrived, since it is written only once
  its file has).

## A catch-up for someone who has been away (migration `0276`)

A director comes back to a room after a week away. Their own Claude reads what is new over the
connector, writes a short catch-up of it (what was decided, what waits on whom, what changed, naming
people) and saves it for everyone in the room. Opening the room, a reader with unread messages sees
the latest catch-up above it, with the moment it covers up to and who wrote it. The site calls no AI
model and has no button that makes one: with unread messages and no catch-up yet, the room says
"Ask your Claude to catch you up on this room." and nothing more.

- **One row per catch-up** in `chat_room_summaries`: the room (tied to the same organisation by a
  composite key, `on delete restrict`), `covers_up_to` (the moment of the last message it covers),
  the words (1 to 4000 characters), who wrote it (no foreign key, so it outlives the account) and
  how (`written_via`, `claude` from the connector, as `posted_via` says of a message), and when.
  Read by the module rule; no policy writes. Nothing is edited or deleted: a newer catch-up is a new
  row, and the index `(room_id, created_at desc)` serves the one question asked, the latest of a
  room. A catch-up is for the whole room, never one person's own.
- **The limits are stated once** in `src/lib/data/chat/chatSummaryRules.ts` and checked by
  `validateChatSummary`, held to the migration by `chatRoomSummariesMigration.test.ts`. `coversUpTo`
  is a date and time with its offset, to the second at least, and is refused, naming the field, when
  it is in the future or later than the room's latest message, or when nothing has been said in the
  room (`coverageRefusal`). It is stored as given, never rounded.
- **`recordChatSummary`** is the one service: the words and moment fit, the room is one of the
  organisation's and not archived (`postingRefusal`, as posting treats a room), then the moment is
  checked against the room's latest message. Saving marks nothing read and tells no one.
- **`record_chat_summary`** is the connector's write in the `chat` area (`isWrite: true`, a
  `moduleAction` on `chat`), taking the organisation, the room, the words and `coversUpTo`, and
  refusing a field's limit led by its name (`words:`, `coversUpTo:`). Its guidance gives the flow
  (read with `read_chat_unread` or `read_chat_room`, write the catch-up yourself, save it here) and
  what a good one holds; it never replaces reading when the person asks for detail, and sends no
  email. The chat doctrine gains the same as its fifth point.
- **The readings show the latest catch-up.** `read_chat_room` and each room of `read_chat_unread`
  give the room's latest catch-up under its heading, with who wrote it, when and the moment it
  covers up to (`describeLatestSummary`), so a Claude sees whether a fresh one exists; and end with
  the exact moment of the last message given, to pass as `coversUpTo` (`coversUpToLine`), since a
  message's own time is shown to the minute.
- **What is unread is measured as the page opens.** The room's load reads the reader's place before
  it marks the room read (`placeInRoom`), and counts the messages shown said after it and not by
  them (`unreadMessagesOf`, the unread rule); only then is the latest catch-up read
  (`readCatchUpForReader`), and a catch-up that covers less than what is unread says how many new
  messages came after it, in one line. The room reads itself again every five seconds, and by then
  nothing is unread, so `ChatCatchUpPanel` keeps the catch-up the page opened with until another
  room is opened. The reader of the new table answers none while the migration has not run
  (`findLatestSummaryOfRoom`, `isSchemaNotYetMigrated`). The panel is a `DashboardPanel` with the
  words in `ProseText`; the organisation export carries the rows.

## Decisions raised in a room (migration `0277`)

When a discussion in a room needs a decision, a director raises it from the message it came from
and names who it waits on; it is tracked until someone closes it with its outcome, while the other
rooms carry on. Each message of an open room has **Raise a decision** beside its files (hidden while
Move mode is on), which opens a modal showing the message's words, a box for the decision to be
taken and a list of the organisation's people for who it waits on. A room with decisions shows a
**Decisions** panel above its messages, open ones first (newest raised first), then closed ones
(latest closed first): the wording, the words of the message it came from, who raised it (or their
Claude), who it waits on and when, a Badge for open or closed, and once closed the outcome and who
closed it when. An open one has **Close with an outcome**, a modal with the outcome box. A message a
decision came from shows "⚑ Decision raised here" with its status, linking to the decision's line.
Chat home has two tabs, **Rooms** and **Decisions**; the second lists every decision across the
rooms in a `RecordsTable` (decision, room linking to it, waiting on, raised by, status, outcome),
open ones first, or an `EmptyState` when none has been raised.

- **One row per decision** in `chat_decisions`: the room it was raised in and the message it came
  from (each tied to the same organisation by a composite key, `on delete restrict`), the wording
  (1 to 2000 characters), who raised it and how (`raised_via`, `site` or `claude`, ready for the
  connector), who it waits on, `status` (`open` or `closed`), and once closed the outcome (1 to
  2000), who closed it and when. The accounts have no foreign key, so the record outlives them.
  `chat_decisions_whole_when_closed` keeps a closed row whole and an open row with none of the
  three. Read by the module rule; no policy writes, and nothing deletes a row.
- **A decision stays in the room it was raised in.** Its message may later be moved (`0273`): the
  decision keeps pointing at the message, shows the message's words itself and stays listed where it
  was raised; the marker on the message shows only in that room. A message may have more than one
  decision; no rule limits that.
- **Closing is the one update.** `closeChatDecision` sets the status, outcome, closer and moment on
  a row still open (`eq('status', 'open')`, so two people closing at once cannot both close it), and
  the `chat_decisions_keep_their_words` trigger refuses any other change whatever writes the row: the
  wording, room, message, raiser and who it waits on are never edited, and a closed decision is not
  reopened. Anyone who can use the organisation's chat may close one, in an archived room too.
- **The limits and refusals are stated once** in `src/lib/data/chat/chatDecisionRules.ts`, checked
  by `validateDecisionRaising` and `validateDecisionClosing`, mirrored by the forms' `maxlength` and
  `required`, and held to the migration by `chatDecisionsMigration.test.ts`.
- **`raiseChatDecision`** is the one service for raising: the wording fits, the room is one of the
  organisation's and not archived (`raisingRefusal`), the message is of the organisation and in that
  room now, and the person waited on is on the organisation (`organisation_people`, matched by id,
  email or name with `findOrganisationMember`, as a Boardroom action's owner is). It takes the
  raiser as a `ChatAuthor`, so the connector's `raise_chat_decision` passes `claude`. Raising
  posts nothing in the room, writes no notification and sends no email.
- **`listDecisionsOfRoom` and `listDecisionsOfOrganisation`** read the latest 200 by the module rule,
  name the people through the service role, give each its room's name and its message's words, and
  order them open first (`decisionsOpenFirst`). Both answer none while the migration has not run,
  since the room and chat home ask on every visit. The organisation export carries the rows.
- **Not built here:** the person waited on is not
  told by the bell: a notification is about a room, a goal or a task, and one about a room shows the
  message it points at as if newly said, so telling of a decision needs a subject of its own.
  Sending a chat decision to a Boardroom agenda, reopening, editing and voting are not built.

## A person's own Claude raises, closes and lists decisions (no migration)

A director asks their own Claude to raise a decision from a message, close one with its outcome, or
say what decisions wait on them, without opening the site. The `chat` area gains three actions in
`src/lib/server/mcp/actions/chatDecisionActions.ts`, offered to everyone and each gated by
`moduleAction` on the `chat` module, each running the service the page runs, so a refusal reads the
same from either.

- **`list_chat_decisions`** (`isWrite: false`) gives the organisation's decisions, or one room's,
  archived or not, through `listDecisionsOfOrganisation` or `listDecisionsOfRoom`, open first: each
  with its id, status, who it waits on, room, wording, the message it came from and that message's
  words in full, who raised it (or their Claude) and when, and once closed who closed it, when and
  its outcome. The ones open on the caller say "waiting on you", and the opening counts them.
  `status` is `open` or `closed` (both when left out) and `limit` 1 to 200, 50 when left out; what
  the limit leaves out is counted, and a listing that reached the 200 the site reads says so. The
  limits and refusals are in `chatDecisionRules.ts`, checked by `validateDecisionListing` in
  `listChatDecisionsAsked`, which refuses a room of another organisation before reading anything.
- **`raise_chat_decision`** runs `raiseChatDecision` with the caller as a `ChatAuthor` posted
  through `claude`, so the row's `raised_via` is `claude` and the room shows it as raised by their
  Claude. `waitingOn` is matched by account id, email or name as the page's list is.
- **`close_chat_decision`** runs `closeChatDecision` as the caller; a closed decision is refused as
  closed already, and one not found points at `list_chat_decisions`.
- **Refused by the field.** Every value is checked by the service the action runs before anything
  is read, against `chatDecisionRules.ts`; `chatConnectorRefusal` leads each refusal with its field
  (`wording:`, `outcome:`, `waitingOn:`, `messageId:`, `decisionId:`), and the input schemas carry
  the same limits (`chatDecisionFields.ts`).
- **`read_chat_room` names the room's open decisions** after its messages: how many, each one's
  wording, id and who it waits on, pointing at `list_chat_decisions` for the rest.
- **The doctrine** (`chatDoctrine.ts`) and each action's guidance say: raise a decision only when
  the person asks for one, in their words, naming who it waits on and never guessing that person;
  close one only on the person's word with the outcome as they gave it, read back to them first,
  since a closed decision is never reopened or changed; list what waits on the person when they
  ask what is outstanding in chat; nothing here emails anyone; and a chat decision is not a
  Boardroom decision.

## A whiteboard in a room (migration `0278`)

A team in a room sketches an idea and shares it in the room, so a quick drawing can settle what
words cannot. The room's header has **Whiteboards · n**, a `Modal` listing the room's boards in a
`RecordsTable` (title, who saved it last and when, the latest saved first; an `EmptyState` when
there are none) and, in an open room, **New whiteboard** with a `FormField` for the title, which
starts a blank board and opens it. A board opens at
`/organisations/<id>/chat/<roomId>/whiteboards/<whiteboardId>`: its title, a toolbar (Pen, Eraser,
Text, the palette, pen width or text size, Undo), the board, **Save**, **Post to the room** and the
way back to the room, with who saved it last and when, and whether there are changes not saved yet.
In an archived room a board is shown and not drawn on.

- **One row per board** in `chat_whiteboards`: the room (tied to a room of the same organisation by
  a composite key, `on delete restrict`), the title (1 to 120 characters), the drawing in `strokes`,
  who saved it last and who started it (no foreign key, so the board outlives the accounts), and
  when it was started and last saved. Read by the module rule; no policy writes, nothing deletes a
  row, and the `chat_whiteboards_keep_their_place` trigger keeps a board in its room and
  organisation with who started it and when.
- **A board is the one thing in chat that is written again.** Saving replaces its title and drawing.
  What is posted to the room is a message with a picture, and is never changed.
- **The drawing is plain data**, in the board's own coordinates of 1600 by 900, whole units: a list
  of items, oldest first, each a pen stroke (`tool: 'pen'`, colour, width, points as `[across,
  down]`) or a text item (`tool: 'text'`, colour, size, the point of its baseline, one line of words).
  The rules are stated once in `src/lib/data/chat/chatWhiteboardRules.ts`: the tools (pen, eraser,
  text), the palette (black, red, blue, green, amber, each drawn in a colour of the site's theme,
  `whiteboardColours.ts`), the pen widths and text sizes, at most 500 items on a board, 1000 points
  in a stroke, 200 characters in a text item, and 500000 bytes in the drawing. `validateWhiteboardItems`
  checks every item and refuses the first that does not fit, naming it and the limit
  (`strokes[3].colour is one of …`); nothing is cut to fit. The migration holds the list to the most
  items and bytes (`chat_whiteboards_drawing_fits`, on `octet_length(strokes::text)`), and
  `whiteboardDrawingBytes` counts the drawing exactly as Postgres writes jsonb back as text, so the
  site refuses before the database would. `chatWhiteboardsMigration.test.ts` holds the two to each other.
- **Drawing is pure functions**, tested without a browser: `whiteboardPen` (a point of the screen to
  the board's units, a line taking a point only once the pen has moved, a full line carried on in a
  new stroke from its end), `whiteboardErasing` (the eraser takes off whole items it touches, so the
  data stays exact; its button says "whole lines"), and `whiteboardHistory` (Undo goes back one
  change at a time, a drawn line, placed words or a whole eraser drag, up to 100 while the board is
  open).
- **The browser's own canvas, no library.** `ChatWhiteboardCanvas` draws the board at its own size,
  scaled to the width of the screen, and takes touch, mouse and stylus alike through pointer events
  (`touch-action: none`, pointer capture, one hand at a time); `whiteboardRendering` draws the items
  on the 2D context, on the theme's light paper whatever the site's theme. Text is placed by tapping
  the board with Text in hand and typing the words in a field beneath it.
- **One person draws at a time, simply and honestly.** Each save carries the moment the board had
  last been saved as the saver opened it (`openedAsSavedAt`); `saveChatWhiteboard` saves only while
  that is still the board's last save (`eq('updated_at', …)`), and otherwise refuses, losing
  nothing of either: "Sam saved this board at 14:02. Open it again to carry on from theirs." No
  locks, no presence, no live drawing together. Saving and starting are refused in an archived room.
- **Posting is the room's own file path.** Post to the room saves the board first, then draws it
  afresh as a PNG (`canvas.toBlob`, `whiteboardPicture`), sends it through the room's
  `grantChatFile` and posts it through the room's `postMessage` (`sendChatFile`, which the composer
  uses too), so the picture is checked as storage holds it and kept like any photo said in the room.
  The message says "Whiteboard: <title>", linked back to the board, and the room shows the picture
  under it. The connector's readings already hand out the picture as one of the message's files; no
  connector action draws, saves or lists boards.
- **The room asks on every visit.** `listWhiteboardsOfRoom` answers none while the migration has not
  run (`isSchemaNotYetMigrated`); the board page itself may fail until it has. The organisation
  export carries the rows; a posted picture is exported with the message's files.
- **Not built here:** two people drawing at once, shapes, pictures on a board, zoom and pan, and any
  way out of a board but the picture posted. A page left with changes not saved gives no warning,
  since the site has no pattern for one yet.
