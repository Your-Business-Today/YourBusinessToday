-- 0442: an organisation's VAT returns, each the nine boxes of one period as filed, and nothing dated in a filed period
-- can change afterwards.
--
-- Story: "as a VAT-registered company keeping its books in YBT, I want VAT on my bills and expenses, the construction
-- reverse charge, and my nine-box VAT return worked out from the ledger" (James, 14 Dec 2026). The boxes are worked
-- from the ledger for any period on the books' VAT page and by the connector (src/lib/data/books/vatReturn/); when the
-- person marks a period's return filed, its nine boxes are kept here as they stood, named as HMRC's Making Tax Digital
-- API names them, and the period is locked: no journal dated in it can be posted, changed or deleted, by any door.
--
--   books_vat_returns           one row per filed period: its dates, its nine boxes, who marked it filed and when.
--   file_books_vat_return       keeps one, refusing a period that overlaps one already filed.
--   books_journal_outside_filed_vat_return
--                               refuses a journal, or a line of one, dated in a filed period.
--
-- Sending the return to HMRC is not part of this: that waits for James's word (HMRC's MTD VAT API).
-- Adds only: one table, two functions and two triggers. Safe to re-run. A filed return is only ever read by the
-- people with books; it is written once, by the server, and never changed. The lock raises SQLSTATE YBVAT, which the
-- server turns into a refusal the person can read.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_vat_returns (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	period_start date not null,
	period_end date not null,
	vat_due_sales numeric(12, 2) not null,
	vat_due_acquisitions numeric(12, 2) not null default 0,
	total_vat_due numeric(12, 2) not null,
	vat_reclaimed_curr_period numeric(12, 2) not null,
	net_vat_due numeric(12, 2) not null check (net_vat_due >= 0),
	total_value_sales_ex_vat numeric(12, 0) not null,
	total_value_purchases_ex_vat numeric(12, 0) not null,
	total_value_goods_supplied_ex_vat numeric(12, 0) not null default 0,
	total_acquisitions_ex_vat numeric(12, 0) not null default 0,
	filed_by_account_id uuid,
	filed_at timestamptz not null default now(),
	check (period_end >= period_start),
	unique (organisation_id, period_start)
);

create index if not exists books_vat_returns_by_period on public.books_vat_returns (organisation_id, period_end);

alter table public.books_vat_returns enable row level security;
drop policy if exists "people with books read them" on public.books_vat_returns;
create policy "people with books read them" on public.books_vat_returns for select
	using (public.can_use_organisation_module(organisation_id, 'books'));

create or replace function public.file_books_vat_return(
	target_organisation_id uuid,
	filed jsonb
)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
declare
	filed_start date := (filed ->> 'period_start')::date;
	filed_end date := (filed ->> 'period_end')::date;
	overlapping public.books_vat_returns;
begin
	perform pg_advisory_xact_lock(hashtext('books_vat_returns:' || target_organisation_id::text));

	select * into overlapping
	from public.books_vat_returns held
	where held.organisation_id = target_organisation_id
		and held.period_start <= filed_end
		and held.period_end >= filed_start;
	if found then
		raise exception 'The VAT return for % to % is filed already, and this period overlaps it.', overlapping.period_start, overlapping.period_end
			using errcode = 'YBVAT';
	end if;

	insert into public.books_vat_returns (
		id, organisation_id, period_start, period_end,
		vat_due_sales, vat_due_acquisitions, total_vat_due, vat_reclaimed_curr_period, net_vat_due,
		total_value_sales_ex_vat, total_value_purchases_ex_vat, total_value_goods_supplied_ex_vat, total_acquisitions_ex_vat,
		filed_by_account_id
	)
	values (
		(filed ->> 'id')::uuid, target_organisation_id, filed_start, filed_end,
		(filed ->> 'vat_due_sales')::numeric, (filed ->> 'vat_due_acquisitions')::numeric, (filed ->> 'total_vat_due')::numeric,
		(filed ->> 'vat_reclaimed_curr_period')::numeric, (filed ->> 'net_vat_due')::numeric,
		(filed ->> 'total_value_sales_ex_vat')::numeric, (filed ->> 'total_value_purchases_ex_vat')::numeric,
		(filed ->> 'total_value_goods_supplied_ex_vat')::numeric, (filed ->> 'total_acquisitions_ex_vat')::numeric,
		(filed ->> 'filed_by_account_id')::uuid
	);
	return true;
end;
$$;

revoke all on function public.file_books_vat_return(uuid, jsonb) from public, anon, authenticated;
grant execute on function public.file_books_vat_return(uuid, jsonb) to service_role;

create or replace function public.books_journal_outside_filed_vat_return()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
declare
	touched_organisation_id uuid;
	touched_dates date[];
	locking public.books_vat_returns;
begin
	if tg_table_name = 'books_journals' then
		touched_organisation_id := coalesce(new.organisation_id, old.organisation_id);
		touched_dates := array_remove(array[
			case when tg_op <> 'DELETE' then new.journal_date end,
			case when tg_op <> 'INSERT' then old.journal_date end
		], null);
	else
		touched_organisation_id := coalesce(new.organisation_id, old.organisation_id);
		select array_agg(journal.journal_date) into touched_dates
		from public.books_journals journal
		where journal.organisation_id = touched_organisation_id
			and journal.id in (
				case when tg_op <> 'DELETE' then new.journal_id end,
				case when tg_op <> 'INSERT' then old.journal_id end
			);
	end if;

	select * into locking
	from public.books_vat_returns filed
	where filed.organisation_id = touched_organisation_id
		and exists (select 1 from unnest(coalesce(touched_dates, '{}'::date[])) as touched(day) where touched.day between filed.period_start and filed.period_end)
	limit 1;
	if found then
		raise exception 'The VAT return for % to % is filed, so nothing dated in it can be posted, changed or deleted.',
			locking.period_start, locking.period_end using errcode = 'YBVAT';
	end if;

	if tg_op = 'DELETE' then
		return old;
	end if;
	return new;
end;
$$;

drop trigger if exists books_journal_outside_filed_vat_return on public.books_journals;
create trigger books_journal_outside_filed_vat_return
	before insert or update or delete on public.books_journals
	for each row execute function public.books_journal_outside_filed_vat_return();

drop trigger if exists books_journal_line_outside_filed_vat_return on public.books_journal_lines;
create trigger books_journal_line_outside_filed_vat_return
	before insert or update or delete on public.books_journal_lines
	for each row execute function public.books_journal_outside_filed_vat_return();

commit;

notify pgrst, 'reload schema';
