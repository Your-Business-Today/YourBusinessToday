-- 0323: Territories shows how far each postcode district has been covered. A district keeps when its full read of
-- accounts began and when it finished, and one function counts, sector by sector, the companies a district holds,
-- how many have had their accounts read and how many were picked. The districts of a territory whose full read was
-- already under way (a screen for cash with no narrowing that has screened a company) are marked as begun then.
-- Safe to run twice.

begin;

set local lock_timeout = '10s';

alter table public.territory_districts add column if not exists cover_started_at timestamptz;
alter table public.territory_districts add column if not exists covered_at timestamptz;

update public.territory_districts as district
set cover_started_at = screen.started_at
from public.cash_screens as screen
where screen.patch_id = district.territory_id
	and screen.sector = ''
	and screen.sic_code = ''
	and screen.companies_done > 0
	and district.cover_started_at is null;

create or replace function public.territory_coverage()
returns table (
	territory_id uuid, outcode text, sector text, company_count bigint, accounts_read_count bigint, picked_count bigint
)
language sql
stable
as $$
	select district.territory_id, company.outcode, company.sector,
		count(*) as company_count,
		count(reading.company_number) as accounts_read_count,
		count(picked.company_number) as picked_count
	from public.register_companies as company
	join public.territory_districts as district on district.outcode = company.outcode
	left join public.company_accounts_readings as reading on reading.company_number = company.company_number
	left join public.picked_prospects as picked on picked.company_number = company.company_number
	where not company.is_gone
	group by district.territory_id, company.outcode, company.sector;
$$;

commit;

notify pgrst, 'reload schema';
