-- 0322: a territory is a name over a list of postcode districts, and a district sits in one territory only.
-- patch_outcodes let two territories hold the same district (Kingston and Surbiton shared eight of ten), so
-- neither said what it covered. territory_districts is keyed by the district, which is what makes it one
-- territory's alone. The rows are copied in, never moved: patch_outcodes stays where it is, unread.
-- Where two territories held a district, Kingston keeps KT1, KT2, KT3, TW10, TW11 and TW12, Surbiton keeps
-- KT5 to KT10 (James, 5 Dec 2026), and anywhere else the older territory keeps it.
-- Safe to run twice.

begin;

set local lock_timeout = '10s';

create table if not exists public.territory_districts (
	outcode text primary key check (outcode ~ '^[A-Z]{1,2}[0-9][A-Z0-9]?$'),
	territory_id uuid not null references public.patches (id) on delete cascade,
	added_at timestamptz not null default now()
);

create index if not exists territory_districts_by_territory on public.territory_districts (territory_id);

alter table public.territory_districts enable row level security;

drop policy if exists "project managers manage territory districts" on public.territory_districts;
create policy "project managers manage territory districts" on public.territory_districts
	for all using (public.is_project_manager()) with check (public.is_project_manager());

insert into public.territory_districts (outcode, territory_id)
select distinct on (held.outcode) held.outcode, held.patch_id
from public.patch_outcodes as held
join public.patches as territory on territory.id = held.patch_id
where held.outcode ~ '^[A-Z]{1,2}[0-9][A-Z0-9]?$'
order by held.outcode,
	(case
		when lower(territory.name) = 'kingston' and held.outcode in ('KT1', 'KT2', 'KT3', 'TW10', 'TW11', 'TW12') then 0
		when lower(territory.name) = 'surbiton' and held.outcode in ('KT5', 'KT6', 'KT7', 'KT8', 'KT9', 'KT10') then 0
		else 1
	end),
	territory.created_at
on conflict (outcode) do nothing;

-- The territory and its districts land together or not at all; a district another territory holds refuses both.
create or replace function public.create_patch(
	patch_name text,
	patch_centre_postcode text,
	patch_radius_miles integer,
	patch_sic_codes text[],
	patch_owner uuid,
	patch_outcodes text[]
)
returns uuid
language plpgsql
as $$
declare
	new_id uuid;
begin
	insert into public.patches (name, centre_postcode, radius_miles, sic_codes, owner_account_id)
	values (patch_name, patch_centre_postcode, patch_radius_miles, patch_sic_codes, patch_owner)
	returning id into new_id;
	insert into public.territory_districts (outcode, territory_id)
	select unnest(patch_outcodes), new_id;
	return new_id;
end;
$$;

-- Every function that read patch_outcodes reads territory_districts instead; nothing else about them changes.
create or replace function public.register_postcodes_to_geocode(page_size integer)
returns table (postcode text)
language sql
stable
as $$
	select distinct company.postcode
	from public.register_companies as company
	join public.territory_districts as district on district.outcode = company.outcode
	left join public.postcode_locations as location on location.postcode = company.postcode
	left join public.postcodes_not_found as not_found
		on not_found.postcode = company.postcode
		and not_found.asked_at > now() - make_interval(days => public.days_before_a_postcode_is_asked_again())
	where company.postcode <> '' and location.postcode is null and not_found.postcode is null and not company.is_gone
	limit page_size;
$$;

create or replace function public.count_register_postcodes_to_geocode()
returns integer
language sql
stable
as $$
	select count(distinct company.postcode)::integer
	from public.register_companies as company
	join public.territory_districts as district on district.outcode = company.outcode
	left join public.postcode_locations as location on location.postcode = company.postcode
	left join public.postcodes_not_found as not_found
		on not_found.postcode = company.postcode
		and not_found.asked_at > now() - make_interval(days => public.days_before_a_postcode_is_asked_again())
	where company.postcode <> '' and location.postcode is null and not_found.postcode is null and not company.is_gone;
$$;

create or replace function public.patch_place_categories(target_patch_id uuid)
returns table (category text, place_count bigint, with_phone_count bigint)
language sql
stable
as $$
	select place.category,
		count(*) as place_count,
		count(*) filter (where place.phone <> '') as with_phone_count
	from public.premises as place
	join public.territory_districts as district
		on district.outcode = place.outcode and district.territory_id = target_patch_id
	where place.source = 'places_dataset' and not place.is_gone
	group by place.category;
$$;

create or replace function public.register_companies_to_check(page_size integer)
returns table (
	company_number text, name text, outcode text, sector text, source_url text, last_filing_transaction_id text,
	status_detail text, last_accounts_type text, is_accounts_overdue boolean, is_confirmation_overdue boolean,
	has_insolvency boolean, has_charges boolean, filings_checked_at timestamp with time zone
)
language sql
stable
as $$
	select company.company_number, company.name, company.outcode, company.sector, company.source_url,
		company.last_filing_transaction_id, company.status_detail, company.last_accounts_type, company.is_accounts_overdue,
		company.is_confirmation_overdue, company.has_insolvency, company.has_charges, company.filings_checked_at
	from public.register_companies as company
	where not company.is_gone
		and exists (select 1 from public.territory_districts as district where district.outcode = company.outcode)
	order by company.filings_checked_at nulls first, company.company_number
	limit page_size;
$$;

create or replace function public.patch_register_companies(target_patch_id uuid)
returns table (
	company_number text, name text, registered_address text, postcode text, outcode text, sector text,
	company_status text, incorporated_on date, account_category text, sic_codes text[], next_accounts_due date,
	next_statement_due date, charge_count integer, first_seen_month date, last_seen_month date, is_gone boolean,
	source_url text, latitude double precision, longitude double precision, net_assets numeric, cash numeric,
	creditors numeric, average_employees integer, figures_made_up_to date, figures_source_url text, status_note text,
	status_detail text, last_accounts_type text, is_accounts_overdue boolean, is_confirmation_overdue boolean,
	has_insolvency boolean, has_charges boolean, filings_checked_at timestamp with time zone
)
language sql
stable
as $$
	select company.company_number, company.name, company.registered_address, company.postcode,
		company.outcode, company.sector, company.company_status, company.incorporated_on,
		company.account_category, company.sic_codes, company.next_accounts_due, company.next_statement_due,
		company.charge_count, company.first_seen_month, company.last_seen_month, company.is_gone,
		company.source_url, location.latitude, location.longitude,
		company.net_assets, company.cash, company.creditors, company.average_employees, company.figures_made_up_to, company.figures_source_url,
		company.status_note, company.status_detail, company.last_accounts_type, company.is_accounts_overdue, company.is_confirmation_overdue,
		company.has_insolvency, company.has_charges, company.filings_checked_at
	from public.register_companies as company
	join public.territory_districts as district
		on district.outcode = company.outcode and district.territory_id = target_patch_id
	join public.postcode_locations as location on location.postcode = company.postcode
	where not company.is_gone
	order by company.company_number;
$$;

commit;

notify pgrst, 'reload schema';
