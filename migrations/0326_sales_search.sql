-- 0326: one search over everything sales holds.
--
-- find_sales_records answers the search box on Pipeline, Leads and Clients: the leads and clients whose name holds
-- the words or whose company number is the number given, the firms on the Pipeline the same way (left out where the
-- firm is already a lead or a client, which is the record that opens), and the people whose name holds the words.
-- It runs as the person asking, so row level security decides what they may see. The door checks the words before
-- they arrive (src/lib/data/salesSearch/salesSearch.ts); words left empty find nothing.
--
-- Adds one function; no table or row is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create or replace function public.find_sales_records(search_words text, search_number text)
returns table (kind text, record_id text, name text, detail text)
language sql
stable
as $$
	with asked as (select lower(btrim(search_words)) as words, upper(btrim(search_number)) as number)
	(
		select 'company', client.id::text, client.name, client.lifecycle_stage
		from public.clients as client, asked
		where asked.words <> '' and not client.is_archived
			and (position(asked.words in lower(client.name)) > 0 or client.company_number = asked.number)
		order by client.name
		limit 25
	)
	union all
	(
		select 'pipeline_firm', company.company_number, company.name, company.registered_address
		from public.picked_prospects as picked
		join public.register_companies as company on company.company_number = picked.company_number, asked
		where asked.words <> ''
			and (position(asked.words in lower(company.name)) > 0 or company.company_number = asked.number)
			and not exists (
				select 1 from public.clients as client
				where client.company_number = picked.company_number and not client.is_archived
			)
		order by company.name
		limit 25
	)
	union all
	(
		select 'person', person.id::text, person.name, coalesce(person.headline, '')
		from public.people as person, asked
		where asked.words <> '' and position(asked.words in lower(person.name)) > 0
		order by person.name
		limit 25
	);
$$;

commit;

notify pgrst, 'reload schema';
