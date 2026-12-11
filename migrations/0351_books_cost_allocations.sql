-- 0351: each cost can be mapped to the invoice it earned, or apportioned across several, never beyond its amount.
--
-- Story: "as a director, I want each cost mapped to the invoice it earned, so that I see the margin on every invoice,
-- customer and cost centre". A cost (books_expenses) is allocated to one or more of the organisation's invoices, each
-- allocation a sum of pounds above nothing; together they come to at most the cost's amount. The rest is unmapped.
--
--   books_cost_allocations  one row per cost and invoice: the amount of the cost the invoice carries, who mapped it
--                           and when.
--   books_map_cost          sets every allocation of one cost in one step, the old ones replaced, refusing a total
--                           beyond the cost's amount or an invoice that is not the organisation's or is void.
--
-- A trigger holds the total to the cost's amount on every write, so no door can map more than the cost.
-- The doors (src/lib/server/books/costMapping/) check every value first and name the field and its limit.
--
-- Adds only: one table, two functions and a trigger, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_cost_allocations (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	expense_id uuid not null references public.books_expenses (id) on delete cascade,
	invoice_id uuid not null references public.books_invoices (id) on delete cascade,
	amount numeric(12, 2) not null check (amount > 0),
	mapped_by uuid references auth.users (id) on delete set null,
	mapped_by_name text not null default '' check (char_length(mapped_by_name) <= 200),
	mapped_at timestamptz not null default now(),
	unique (expense_id, invoice_id)
);

create index if not exists books_cost_allocations_by_invoice on public.books_cost_allocations (organisation_id, invoice_id);

alter table public.books_cost_allocations enable row level security;
drop policy if exists "people with books keep them" on public.books_cost_allocations;
create policy "people with books keep them" on public.books_cost_allocations for all
	using (public.can_use_organisation_module(organisation_id, 'books'))
	with check (public.can_use_organisation_module(organisation_id, 'books'));

create or replace function public.books_cost_allocations_within_the_cost()
returns trigger
language plpgsql
as $$
declare
	cost_amount numeric;
	mapped_total numeric;
begin
	select amount into cost_amount from public.books_expenses where id = new.expense_id;
	select coalesce(sum(amount), 0) into mapped_total from public.books_cost_allocations where expense_id = new.expense_id;
	if mapped_total > cost_amount then
		raise exception 'amount: the allocations of a cost come to at most its amount, %; % was mapped.', cost_amount, mapped_total using errcode = '22023';
	end if;
	return null;
end;
$$;

drop trigger if exists books_cost_allocations_stay_within_the_cost on public.books_cost_allocations;
create constraint trigger books_cost_allocations_stay_within_the_cost
	after insert or update on public.books_cost_allocations
	deferrable initially deferred
	for each row execute function public.books_cost_allocations_within_the_cost();

create or replace function public.books_map_cost(
	target_organisation_id uuid,
	target_expense_id uuid,
	new_allocations jsonb,
	mapper uuid,
	mapper_name text
)
returns boolean
language plpgsql
security invoker
set search_path to 'public'
as $$
declare
	cost_amount numeric;
begin
	select amount into cost_amount from public.books_expenses
	where id = target_expense_id and organisation_id = target_organisation_id
	for update;
	if not found then
		return false;
	end if;
	if exists (
		select 1 from jsonb_to_recordset(new_allocations) as given(invoice_id uuid, amount numeric)
		left join public.books_invoices invoice on invoice.id = given.invoice_id and invoice.organisation_id = target_organisation_id
		where invoice.id is null or invoice.status = 'void'
	) then
		raise exception 'invoiceId: each invoice is one of the organisation''s and not void.' using errcode = '22023';
	end if;
	delete from public.books_cost_allocations where expense_id = target_expense_id and organisation_id = target_organisation_id;
	insert into public.books_cost_allocations (organisation_id, expense_id, invoice_id, amount, mapped_by, mapped_by_name)
	select target_organisation_id, target_expense_id, given.invoice_id, given.amount, mapper, coalesce(mapper_name, '')
	from jsonb_to_recordset(new_allocations) as given(invoice_id uuid, amount numeric);
	return true;
end;
$$;

commit;

notify pgrst, 'reload schema';
