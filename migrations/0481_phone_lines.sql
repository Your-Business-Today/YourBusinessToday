-- 0481: each client phone line YBT runs as a service, with who the voice agent may put a caller through to.
--
-- Story of task b7ec2e6e, under 7d333a07: "as the Jewel office team, and YBT running phone lines as a service, I want
-- everything jewel-telephony does today to run from YBT, so that the lines keep working exactly as they do now when
-- Jeremy's repo is retired, and the service can be offered to other clients". This first chunk holds each line's set-up.
--
--   phone_lines                one row per client line: its number, its line code, the company it answers for, the
--                              mailbox its calls go to and how it is answered.
--   phone_line_put_throughs    who the voice agent may put a caller through to on a line, and when.
--   phone_line_team_mailboxes  a team's own mailbox on a line, for a message taken for that team.
--
-- Nothing here is tied to one voice agent: the agent's own settings are pushed from these rows by a later chunk.
-- Nothing here changes who answers a call: the live lines still run from jewel-telephony.
-- Administrators keep the rows on /admin/phone-lines or through the connector; staff read them. The limits mirror
-- src/lib/data/phoneLines/phoneLineLimits.ts, which the doors check first.
--
-- Jewel's five lines, 1011 to 1015, are held as jewel-telephony holds them on 16 Dec 2026: the numbers and greetings
-- from its vapi/ folder, the mailboxes from its mailer routes and the put-through people from each line's transfer
-- destinations and instructions. They are added only where the company is in organisations, and never over a line
-- already held.
--
-- Adds only: three new tables and their rows, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.phone_lines (
	id uuid primary key default gen_random_uuid(),
	line_code text not null unique check (line_code ~ '^[A-Za-z0-9-]{1,20}$'),
	number text not null unique check (number ~ '^\+[1-9][0-9]{6,14}$'),
	name text not null check (char_length(name) between 1 and 120),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	mailbox text not null check (char_length(mailbox) between 3 and 254),
	greeting text not null check (char_length(greeting) between 1 and 1000),
	set_up_by uuid references auth.users (id) on delete set null,
	set_up_at timestamptz not null default now()
);

create table if not exists public.phone_line_put_throughs (
	id uuid primary key default gen_random_uuid(),
	phone_line_id uuid not null references public.phone_lines (id) on delete cascade,
	name text not null check (char_length(name) between 1 and 120),
	number text not null check (number ~ '^\+[1-9][0-9]{6,14}$'),
	when_to_use text not null check (char_length(when_to_use) between 1 and 1000),
	added_at timestamptz not null default now(),
	unique (phone_line_id, name)
);

create table if not exists public.phone_line_team_mailboxes (
	phone_line_id uuid not null references public.phone_lines (id) on delete cascade,
	team text not null check (team ~ '^[a-z]+(_[a-z]+)*$' and char_length(team) <= 40),
	mailbox text not null check (char_length(mailbox) between 3 and 254),
	primary key (phone_line_id, team)
);

alter table public.phone_lines enable row level security;
alter table public.phone_line_put_throughs enable row level security;
alter table public.phone_line_team_mailboxes enable row level security;

drop policy if exists "staff read phone lines" on public.phone_lines;
create policy "staff read phone lines" on public.phone_lines for select using (public.is_project_manager());
drop policy if exists "administrators keep phone lines" on public.phone_lines;
create policy "administrators keep phone lines" on public.phone_lines
	for all using (public.is_administrator()) with check (public.is_administrator());

drop policy if exists "staff read put-through people" on public.phone_line_put_throughs;
create policy "staff read put-through people" on public.phone_line_put_throughs
	for select using (public.is_project_manager());
drop policy if exists "administrators keep put-through people" on public.phone_line_put_throughs;
create policy "administrators keep put-through people" on public.phone_line_put_throughs
	for all using (public.is_administrator()) with check (public.is_administrator());

drop policy if exists "staff read team mailboxes" on public.phone_line_team_mailboxes;
create policy "staff read team mailboxes" on public.phone_line_team_mailboxes
	for select using (public.is_project_manager());
drop policy if exists "administrators keep team mailboxes" on public.phone_line_team_mailboxes;
create policy "administrators keep team mailboxes" on public.phone_line_team_mailboxes
	for all using (public.is_administrator()) with check (public.is_administrator());

insert into public.phone_lines (line_code, number, name, organisation_id, mailbox, greeting)
select held.line_code, held.number, held.name, held.organisation_id, held.mailbox, held.greeting
from (values
	('1011', '+447482556010', 'Jewel Emergency 1011', 'd5c6c8be-4751-405a-a25d-145b8dda9539'::uuid, 'info@jewelps.co.uk',
		'Jewel Property Serve emergency line, this is Ellie. The team are on other calls. Calls are recorded. How can I help?'),
	('1012', '+447863762711', 'Jewel Property Serve 1012', 'd5c6c8be-4751-405a-a25d-145b8dda9539'::uuid, 'info@jewelps.co.uk',
		'Hello, you''ve reached Jewel Property Serve. Calls are recorded. Please bear with me a moment while I try the team for you.'),
	('1013', '+447782240395', 'Jewel Passive Fire 1013', 'a79d7c4e-17ed-49c4-b8dc-e9eaf0ea48d5'::uuid, 'info@jewelpfp.co.uk',
		'Hello, you''re through to Jewel Passive Fire Protection, Ellie speaking. Calls are recorded. How can I help?'),
	('1014', '+447401484178', 'Jewel Bespoke Build 1014', '097dd5ab-de8d-46c6-b53f-3f6587b78f3c'::uuid, 'info@jewelenterprises.co.uk',
		'Thank you for calling Jewel Bespoke Build. Calls are recorded so we can take an accurate message. This is Ellie speaking, how can we help?'),
	('1015', '+447476955870', 'Jewel Reception 1015', '499c9c99-17a4-4ea9-b716-ce001695d78d'::uuid, 'info@jewelenterprises.co.uk',
		'Hello, you''re through to Jewel Enterprises, Ellie speaking. Calls are recorded. How can I help?')
) as held (line_code, number, name, organisation_id, mailbox, greeting)
where exists (select 1 from public.organisations where organisations.id = held.organisation_id)
on conflict do nothing;

insert into public.phone_line_team_mailboxes (phone_line_id, team, mailbox)
select phone_lines.id, held.team, held.mailbox
from (values
	('1012', 'admin', 'info@jewelps.co.uk'),
	('1012', 'accounts', 'accounts@jewelps.co.uk'),
	('1012', 'quotes', 'enquiries@jewelps.co.uk')
) as held (line_code, team, mailbox)
join public.phone_lines on phone_lines.line_code = held.line_code
on conflict do nothing;

insert into public.phone_line_put_throughs (phone_line_id, name, number, when_to_use)
select phone_lines.id, held.name, held.number, held.when_to_use
from (values
	('1011', 'Duty mobile', '+447949993391',
		'Only when an urgent caller insists on speaking to a person straight away. The call-out team have just been tried, so this line never puts a caller through to them, Jeremy, Nigel, Katie or the office.'),
	('1012', 'Office phone', '+447405294076',
		'Rung once at the start of every call, at any time of day, before the caller has said anything. Never a second time in the same call.'),
	('1012', 'Emergency call-out team', '+447482556010',
		'At any time, for a live problem at a property: a leak, no heating or hot water, an electrical fault, or anything unsafe.'),
	('1013', 'Jeremy Ferendinos', '+447949993391',
		'In office hours (Monday to Friday, 08:00 to 16:00), every caller who is put through, whoever or whatever they ask for, except an urgent or safety call. If he does not answer, a message is taken and nobody else is tried.'),
	('1013', 'Stuart Barrance', '+447563648111',
		'At any time, only for an urgent or fire safety call, or a delivery driver at one of our sites now who needs someone. Never because the caller asked for Stuart.'),
	('1014', 'Jeremy Ferendinos', '+447949993391',
		'In office hours, when a caller asks for Jeremy by name and it is not a sales call.'),
	('1014', 'Nigel Reilly', '+447951060633',
		'In office hours, when a caller asks for Nigel by name and it is not a sales call. Rings the office phone, where Katie can get Nigel.'),
	('1014', 'Katie Prentice', '+447951060633',
		'In office hours, when a caller asks for Katie by name and it is not a sales call. Rings the office phone.'),
	('1014', 'Office phone', '+447951060633',
		'In office hours, when a caller asks for anyone else by name or for the office, and it is not a sales call.'),
	('1014', 'Emergency call-out team', '+447482556010',
		'At any time, for a live problem at a property: a leak, no heating or hot water, an electrical fault, or anything unsafe.'),
	('1014', 'Duty mobile', '+447949993391',
		'At any time, for any other urgent call where the caller says what the problem is, or a delivery driver at one of our sites now who needs someone.'),
	('1015', 'Jeremy Ferendinos', '+447949993391',
		'In office hours, when a caller asks for Jeremy, Stuart or Scarlett, or calls about Jewel Passive Fire Protection work, and it is not a sales call.'),
	('1015', 'Frank Stroffolino', '+447944623636',
		'In office hours, when a caller asks for Frank, or calls about Jewel Property Serve work, and it is not a sales call.'),
	('1015', 'Nigel Reilly', '+447951060633',
		'In office hours, when a caller asks for Nigel by name and it is not a sales call. Rings the office phone.'),
	('1015', 'Katie Prentice', '+447951060633',
		'In office hours, when a caller asks for Katie by name and it is not a sales call. Rings the office phone.'),
	('1015', 'Office phone', '+447951060633',
		'In office hours, when a caller asks for anyone else, calls about Jewel Bespoke Build work or anything that cannot be placed, or is a delivery driver at a site. Never for accounts, invoices or payments, which are taken as a message.'),
	('1015', 'Emergency call-out team', '+447482556010',
		'At any time, for a live problem at a property: a leak, no heating or hot water, an electrical fault, or anything unsafe.'),
	('1015', 'Stuart Barrance', '+447563648111',
		'At any time, for a fire safety emergency: a live fire safety risk, a failed fire door, or a fire risk assessment, enforcement or inspection deadline.'),
	('1015', 'Duty mobile', '+447949993391',
		'Any other urgent call where the caller says what the problem is and wants to be put through, or a delivery driver at a site outside office hours.')
) as held (line_code, name, number, when_to_use)
join public.phone_lines on phone_lines.line_code = held.line_code
on conflict do nothing;

commit;

notify pgrst, 'reload schema';
