-- 0500: a VAT return sent to HMRC keeps HMRC's receipt, and the books keep what HMRC says is owed and paid.
--
-- Story 015f73e3, chunk 74c14de5: "Send the nine boxes to HMRC and read what is owed and paid" (James, 17 Dec 2026:
-- "why cant YBT file VAT and CIS, lets get going on whatever process"). The person ticks HMRC's declaration and sends
-- the period's nine boxes from the books' VAT page; the return is then marked filed as before (0442) and HMRC's receipt
-- is kept beside it. A second press reads the charges HMRC holds and the payments it has had for the last year.
--
--   books_vat_submissions   one row per return HMRC accepted: the filed return, the period key it went under, and
--                           HMRC's processing date, form bundle number, charge reference and payment indicator.
--   books_vat_liabilities   the charges HMRC holds against the company's VAT, as HMRC last gave them.
--   books_vat_payments      the payments HMRC has received towards them, as HMRC last gave them.
--   keep_vat_balances       replaces an organisation's liabilities and payments with HMRC's latest reading, at once.
--
-- The limits mirror src/lib/data/books/hmrc/vatSubmission.ts and vatBalance.ts. Written by the server only, after the
-- books module check; people with books read them. Adds three tables and one function. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_vat_submissions (
	vat_return_id uuid primary key references public.books_vat_returns (id) on delete restrict,
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	period_key text not null check (char_length(period_key) between 1 and 4),
	processing_date timestamptz not null,
	form_bundle_number text not null check (char_length(form_bundle_number) between 1 and 20),
	charge_ref_number text check (char_length(charge_ref_number) <= 16),
	payment_indicator text check (payment_indicator in ('DD', 'BANK')),
	submitted_by uuid references auth.users (id) on delete set null,
	submitted_at timestamptz not null default now()
);

create index if not exists books_vat_submissions_by_organisation on public.books_vat_submissions (organisation_id);

create table if not exists public.books_vat_liabilities (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	period_from date not null,
	period_to date not null,
	charge_type text not null check (char_length(charge_type) between 1 and 100),
	original_amount numeric(15, 2) not null,
	outstanding_amount numeric(15, 2),
	due_on date,
	read_at timestamptz not null default now()
);

create index if not exists books_vat_liabilities_by_organisation on public.books_vat_liabilities (organisation_id, period_from);

create table if not exists public.books_vat_payments (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	amount numeric(15, 2) not null,
	received_on date,
	read_at timestamptz not null default now()
);

create index if not exists books_vat_payments_by_organisation on public.books_vat_payments (organisation_id, received_on);

alter table public.books_vat_submissions enable row level security;
alter table public.books_vat_liabilities enable row level security;
alter table public.books_vat_payments enable row level security;

drop policy if exists "people with books read them" on public.books_vat_submissions;
create policy "people with books read them" on public.books_vat_submissions for select
	using (public.can_use_organisation_module(organisation_id, 'books'));
drop policy if exists "people with books read them" on public.books_vat_liabilities;
create policy "people with books read them" on public.books_vat_liabilities for select
	using (public.can_use_organisation_module(organisation_id, 'books'));
drop policy if exists "people with books read them" on public.books_vat_payments;
create policy "people with books read them" on public.books_vat_payments for select
	using (public.can_use_organisation_module(organisation_id, 'books'));

create or replace function public.keep_vat_balances(target_organisation_id uuid, liabilities jsonb, payments jsonb)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
	delete from public.books_vat_liabilities where organisation_id = target_organisation_id;
	delete from public.books_vat_payments where organisation_id = target_organisation_id;
	insert into public.books_vat_liabilities (organisation_id, period_from, period_to, charge_type, original_amount, outstanding_amount, due_on)
	select target_organisation_id, given.period_from, given.period_to, given.charge_type, given.original_amount, given.outstanding_amount, given.due_on
	from jsonb_to_recordset(liabilities) as given (
		period_from date, period_to date, charge_type text, original_amount numeric, outstanding_amount numeric, due_on date
	);
	insert into public.books_vat_payments (organisation_id, amount, received_on)
	select target_organisation_id, given.amount, given.received_on
	from jsonb_to_recordset(payments) as given (amount numeric, received_on date);
end;
$$;

revoke all on function public.keep_vat_balances(uuid, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.keep_vat_balances(uuid, jsonb, jsonb) to service_role;

commit;
