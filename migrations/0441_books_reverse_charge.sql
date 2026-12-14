-- 0441: the construction industry's domestic reverse charge, on invoice lines, billing schedule lines and suppliers' bills.
--
-- Story: "as a VAT-registered company keeping its books in YBT, I want VAT on my bills and expenses, the construction
-- reverse charge, and my nine-box VAT return worked out from the ledger" (James, 14 Dec 2026). Under the reverse charge
-- (VAT Act 1994 section 55A) the seller charges no VAT and the customer pays it to HMRC. Two rates join the list every
-- line and bill may carry: reverse_standard (20%) and reverse_reduced (5%). A line at either charges no VAT
-- (vat_percent 0), so every total stays what the customer pays; the invoice says the reverse charge applies and what VAT
-- the customer pays HMRC. The rates are stated once in src/lib/data/vat/lineVatRates.ts.
--
-- A bill under the reverse charge is owed to the supplier without VAT, so its journal debits the cost whole and the VAT
-- to VAT reclaimable (1400), crediting the same VAT to VAT owed to HMRC (2250). record_books_expense (as 0440 left it)
-- is put back with the same signature, now expecting those debits and that credit for a reverse charge cost.
--
-- Additive and safe to re-run: three checks widened to more rates, and one function re-made. No row is changed.

begin;

set local lock_timeout = '5s';

alter table public.books_invoice_lines drop constraint if exists books_invoice_lines_vat_rate_check;
alter table public.books_invoice_lines
	add constraint books_invoice_lines_vat_rate_check check (vat_rate in ('standard', 'reduced', 'zero', 'exempt', 'none', 'reverse_standard', 'reverse_reduced'));

alter table public.books_billing_schedule_lines drop constraint if exists books_billing_schedule_lines_vat_rate_check;
alter table public.books_billing_schedule_lines
	add constraint books_billing_schedule_lines_vat_rate_check check (vat_rate in ('standard', 'reduced', 'zero', 'exempt', 'none', 'reverse_standard', 'reverse_reduced'));

alter table public.books_expenses drop constraint if exists books_expenses_vat_rate_check;
alter table public.books_expenses
	add constraint books_expenses_vat_rate_check check (vat_rate in ('standard', 'reduced', 'zero', 'exempt', 'none', 'reverse_standard', 'reverse_reduced'));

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
	is_reverse_charge boolean := coalesce(cost_vat ->> 'vat_rate', 'none') like 'reverse_%';
	expected_debits numeric;
	reclaimed numeric;
	owed numeric;
	expected_owed numeric;
begin
	if new_expense_id is null then
		raise exception 'A cost recorded in one step is given its id by the server.' using errcode = '22023';
	end if;
	if amount is null or amount <= 0 or amount <> round(amount, 2) then
		raise exception 'A cost is above nothing, to the penny; % was given.', amount using errcode = '22023';
	end if;

	posted_journal_id := public.post_books_journal_in_step(target_organisation_id, recorded_journal);
	journal_amount := public.books_journal_debits(target_organisation_id, posted_journal_id);
	expected_debits := amount + (case when is_reverse_charge then kept_vat_amount else 0 end);
	if journal_amount is distinct from expected_debits then
		raise exception 'Journal % posts % but the cost is %.', posted_journal_id, journal_amount, expected_debits using errcode = '22023';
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

	select coalesce(sum(line.credit), 0) into owed
	from public.books_journal_lines line
	where line.organisation_id = target_organisation_id
		and line.journal_id = posted_journal_id
		and line.account_id = (cost_vat ->> 'owed_on_account_id')::uuid;
	expected_owed := (case when is_reverse_charge then kept_vat_amount else 0 end);
	if owed is distinct from expected_owed then
		raise exception 'Journal % owes % of VAT under the reverse charge but the cost carries %.', posted_journal_id, owed, kept_vat_amount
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
