-- 0316: picked firms that are really the same business are linked, and one email is written regarding them all.
--
-- James, 5 Dec 2026 (story 069dbdc5): "if something is the same as another company they should be linked, the email
-- should be regarding both companies". Craggy Island and White Spider Climbing both gave climb@whitespiderclimbing.com;
-- MM Artists and Nick Grace Management share a director and one mailbox.
--
-- A link is read, not kept: two picked firms are linked when they share a contact email, a business email domain
-- (never a mailbox provider's, listed once below) or a current director on Companies House. Only what cannot be
-- read is kept: each firm's directors as Companies House named them (picked_firm_directors), and what a person
-- decided about a pair (prospect_link_decisions: linked by hand, or not the same business). linked_prospects gives
-- every linked firm the key of its group, following links through, so three firms joined two at a time are one group.
--
-- An approach says which other companies it is regarding (covered_company_numbers). The ready view and the research
-- view keep their columns and gain one condition each: a firm linked with one that has an email is not drafted for
-- or researched again by itself. No row is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.picked_firm_directors (
	company_number text not null references public.picked_prospects (company_number) on delete cascade,
	officer_id text not null,
	name text not null,
	read_at timestamptz not null default now(),
	primary key (company_number, officer_id)
);

alter table public.picked_firm_directors drop constraint if exists picked_firm_directors_officer_length;
alter table public.picked_firm_directors add constraint picked_firm_directors_officer_length
	check (char_length(officer_id) between 1 and 200);
alter table public.picked_firm_directors drop constraint if exists picked_firm_directors_name_length;
alter table public.picked_firm_directors add constraint picked_firm_directors_name_length
	check (char_length(name) between 1 and 300);

create index if not exists picked_firm_directors_officer on public.picked_firm_directors (officer_id);

alter table public.picked_prospects add column if not exists directors_read_at timestamptz;

create table if not exists public.prospect_link_decisions (
	company_number text not null references public.picked_prospects (company_number) on delete cascade,
	other_company_number text not null references public.picked_prospects (company_number) on delete cascade,
	is_linked boolean not null,
	decided_by uuid references auth.users (id) on delete set null,
	decided_at timestamptz not null default now(),
	primary key (company_number, other_company_number)
);

alter table public.prospect_link_decisions drop constraint if exists prospect_link_decisions_pair_in_order;
alter table public.prospect_link_decisions add constraint prospect_link_decisions_pair_in_order
	check (company_number < other_company_number);

alter table public.prospect_approaches add column if not exists covered_company_numbers text[] not null default '{}';

create or replace view public.prospect_link_pairs with (security_invoker = true) as
	with addressed as (
		select picked.company_number, lower(picked.email) as email, split_part(lower(picked.email), '@', 2) as email_domain
		from public.picked_prospects picked
		where picked.email <> ''
	),
	found as (
		select one.company_number, other.company_number as other_company_number, 'same_email' as reason, one.email as detail
		from addressed one
		join addressed other on other.email = one.email and other.company_number <> one.company_number
		union all
		select one.company_number, other.company_number, 'same_email_domain', one.email_domain
		from addressed one
		join addressed other on other.email_domain = one.email_domain and other.email <> one.email
		where one.email_domain <> all (array[
			'gmail.com', 'googlemail.com', 'outlook.com', 'hotmail.com', 'hotmail.co.uk', 'live.com', 'live.co.uk', 'msn.com',
			'yahoo.com', 'yahoo.co.uk', 'ymail.com', 'icloud.com', 'me.com', 'mac.com', 'aol.com', 'aol.co.uk',
			'btinternet.com', 'btconnect.com', 'btopenworld.com', 'sky.com', 'virginmedia.com', 'ntlworld.com',
			'blueyonder.co.uk', 'talktalk.net', 'tiscali.co.uk', 'protonmail.com', 'proton.me', 'gmx.com', 'gmx.co.uk',
			'mail.com', 'zoho.com'
		])
		union all
		select one.company_number, other.company_number, 'shared_director', one.name
		from public.picked_firm_directors one
		join public.picked_firm_directors other on other.officer_id = one.officer_id and other.company_number <> one.company_number
		union all
		select decision.company_number, decision.other_company_number, 'linked_by_hand', ''
		from public.prospect_link_decisions decision
		where decision.is_linked
		union all
		select decision.other_company_number, decision.company_number, 'linked_by_hand', ''
		from public.prospect_link_decisions decision
		where decision.is_linked
	)
	select found.company_number, found.other_company_number, found.reason, found.detail
	from found
	where not exists (
		select 1 from public.prospect_link_decisions decision
		where not decision.is_linked
			and decision.company_number = least(found.company_number, found.other_company_number)
			and decision.other_company_number = greatest(found.company_number, found.other_company_number)
	);

create or replace view public.linked_prospects with (security_invoker = true) as
	with recursive reached (company_number, member) as (
		select pair.company_number, pair.other_company_number
		from public.prospect_link_pairs pair
		union
		select reached.company_number, pair.other_company_number
		from reached
		join public.prospect_link_pairs pair on pair.company_number = reached.member
	)
	select reached.company_number, min(least(reached.company_number, reached.member)) as group_key
	from reached
	group by reached.company_number;

create or replace view public.picked_prospects_ready_to_approach with (security_invoker = true) as
	select picked.*
	from public.picked_prospects picked
	where picked.email <> ''
		and not exists (
			select 1 from public.prospect_approaches approach
			where approach.company_number = picked.company_number and approach.state <> 'removed'
		)
		and not exists (
			select 1 from public.suppressed_companies suppressed
			where suppressed.company_number = picked.company_number
		)
		and (
			select count(*) from public.prospect_research_findings finding
			where finding.company_number = picked.company_number
		) = 5
		and not exists (
			select 1
			from public.linked_prospects own
			join public.linked_prospects linked on linked.group_key = own.group_key and linked.company_number <> own.company_number
			join public.prospect_approaches approach on approach.company_number = linked.company_number and approach.state <> 'removed'
			where own.company_number = picked.company_number
		);

create or replace view public.picked_prospects_needing_research with (security_invoker = true) as
	select picked.*
	from public.picked_prospects picked
	where not exists (
			select 1 from public.prospect_approaches approach
			where approach.company_number = picked.company_number and approach.state not in ('removed', 'drafted')
		)
		and not exists (
			select 1 from public.suppressed_companies suppressed
			where suppressed.company_number = picked.company_number
		)
		and (
			select count(*) from public.prospect_research_findings finding
			where finding.company_number = picked.company_number
		) < 5
		and not exists (
			select 1
			from public.linked_prospects own
			join public.linked_prospects linked on linked.group_key = own.group_key and linked.company_number <> own.company_number
			join public.prospect_approaches approach on approach.company_number = linked.company_number and approach.state not in ('removed', 'drafted')
			where own.company_number = picked.company_number
		);

alter table public.picked_firm_directors enable row level security;

drop policy if exists "project managers manage picked firm directors" on public.picked_firm_directors;
create policy "project managers manage picked firm directors" on public.picked_firm_directors
	for all using (public.is_project_manager()) with check (public.is_project_manager());

alter table public.prospect_link_decisions enable row level security;

drop policy if exists "project managers manage prospect link decisions" on public.prospect_link_decisions;
create policy "project managers manage prospect link decisions" on public.prospect_link_decisions
	for all using (public.is_project_manager()) with check (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
