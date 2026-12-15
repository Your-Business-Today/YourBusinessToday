-- 0440: each cost from a supplier keeps the VAT on its bill, and its recording reclaims that VAT.
--
-- Story: "as a VAT-registered company keeping its books in YBT, I want VAT on my bills and expenses, the construction
-- reverse charge, and my nine-box VAT return worked out from the ledger" (James, 14 Dec 2026). A cost's amount stays
-- what the supplier is owed, VAT and all, so every payment, pay run and statement reads it as before; beside it the
-- cost keeps the rate the bill charges (standard, reduced, zero, exempt, or none), the percentage that rate stood at,
-- and the VAT within the amount. The rates are stated once in src/lib/data/vat/lineVatRates.ts.
--
-- record_books_expense (0198) is put back as it was, and now also keeps the VAT the server hands it beside the journal
-- (recorded_journal -> 'cost_vat'), checking that the journal debits exactly that VAT to the account it names, VAT reclaimable (1400), so a
-- cost's VAT and its posting can never disagree. Every door that records a cost goes through it: the cost recorded
-- on its own, paid personally (0228) and matched to a bank line (0223), none of which is re-made here.
--
-- Every cost already kept carries none, as it always has. Additive and safe to re-run.

begin;

set local lock_timeout = '5s';

alter table public.books_expenses
	add column if not exists vat_rate text not null default 'none'
		check (vat_rate in ('standard', 'reduced', 'zero', 'exempt', 'none')),
	add column if not exists vat_percent numeric(5, 2) not null default 0
		check (vat_percent between 0 and 100),
	add column if not exists vat_amount numeric(12, 2) not null default 0
		check (vat_amount >= 0);

alter table public.books_expenses
	drop constraint if exists books_expenses_vat_within_amount;

alter table public.books_expenses
	add constraint books_expenses_vat_within_amount check (vat_amount < amount);

create or replace function public.record_books_expense(
	target_organisation_id uuid,
	new_expense_id uuid,
	expense_date date,
	supplier text,
	description text,
	amount numeric,
	expense_account_id uuid,
	cost_centre_id uuid,
	paid_on date,
	recorded_journal jsonb
)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
declare
	posted_journal_id uuid;
	journal_amount numeric;
	cost_vat jsonb := coalesce(recorded_journal -> 'cost_vat', '{}'::jsonb);
	kept_vat_rate text := coalesce(cost_vat ->> 'vat_rate', 'none');
	kept_vat_percent numeric := coalesce((cost_vat ->> 'vat_percent')::numeric, 0);
	kept_vat_amount numeric := coalesce((cost_vat ->> 'vat_amount')::numeric, 0);
	reclaimed numeric;
begin
	if new_expense_id is null then
		raise exception 'A cost recorded in one step is given its id by the server.' using errcode = '22023';
	end if;
	if amount is null or amount <= 0 or amount <> round(amount, 2) then
		raise exception 'A cost is above nothing, to the penny; % was given.', amount using errcode = '22023';
	end if;

	posted_journal_id := public.post_books_journal_in_step(target_organisation_id, recorded_journal);
	journal_amount := public.books_journal_debits(target_organisation_id, posted_journal_id);
	if journal_amount is distinct from amount then
		raise exception 'Journal % posts % but the cost is %.', posted_journal_id, journal_amount, amount using errcode = '22023';
	end if;

	select coalesce(sum(line.debit), 0) into reclaimed
	from public.books_journal_lines line
	where line.organisation_id = target_organisation_id
		and line.journal_id = posted_journal_id
		and line.account_id = (cost_vat ->> 'reclaimed_on_account_id')::uuid;
	if reclaimed is distinct from kept_vat_amount then
		raise exception 'Journal % reclaims % of VAT but the cost carries %.', posted_journal_id, reclaimed, kept_vat_amount
			using errcode = '22023';
	end if;

	insert into public.books_expenses (
		id, organisation_id, expense_date, supplier, description, amount,
		expense_account_id, cost_centre_id, paid_on, recorded_journal_id,
		vat_rate, vat_percent, vat_amount
	)
	values (
		new_expense_id, target_organisation_id, expense_date, supplier, description, amount,
		expense_account_id, cost_centre_id, paid_on, posted_journal_id,
		kept_vat_rate, kept_vat_percent, kept_vat_amount
	);
	return true;
end;
$$;

revoke all on function public.record_books_expense(uuid, uuid, date, text, text, numeric, uuid, uuid, date, jsonb) from public, anon, authenticated;
grant execute on function public.record_books_expense(uuid, uuid, date, text, text, numeric, uuid, uuid, date, jsonb) to service_role;

commit;

notify pgrst, 'reload schema';
