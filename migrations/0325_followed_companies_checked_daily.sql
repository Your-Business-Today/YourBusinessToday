-- 0325: the firms being followed are checked daily, and the weekly check of the whole register stops.
--
-- register_companies_to_check handed the filings watcher every live company in a territory, the longest unchecked
-- first, which took the register a week to get round. It now hands it only the companies somebody is following:
-- the firms on the Pipeline (picked_prospects) and the leads and clients not archived, where the register holds
-- them. What the watcher finds is kept as before: each filing in company_filings with its kind and date, and each
-- change of standing in area_events against its company number.
--
-- Replaces one function, same name and signature; no table or row is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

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
		and (
			exists (select 1 from public.picked_prospects as picked where picked.company_number = company.company_number)
			or exists (
				select 1 from public.clients as client
				where client.company_number = company.company_number and not client.is_archived
			)
		)
	order by company.filings_checked_at nulls first, company.company_number
	limit page_size;
$$;

commit;

notify pgrst, 'reload schema';
