-- 0350: each week's cashflow forecast is kept as it stood, so a finished week can be set against what the bank shows.
--
-- Story: "as a director, I want a weekly cashflow forecast fed from what we are owed, what we owe and what we bill,
-- so that I see a cash gap weeks before it arrives". The cashflow_snapshots watch source takes one snapshot of the
-- thirteen weeks for each organisation keeping books, in the first knock of each week, and never rewrites it.
--
--   week_of          the Monday of the week it was taken in, which is also its first week; one per organisation a week.
--   taken_on         the day it was taken.
--   opening_balance  the cash at bank the weeks start from.
--   weeks            the thirteen weeks as the grid stood: each week's groups, money in and out, net, the cash after
--                    and what was only proposed (src/lib/data/books/cashflow/snapshots/cashflowSnapshot.ts).
--
-- A snapshot is never rewritten: people with books may read and add one, nobody may change one (a trigger refuses
-- every update, the service's too), and rows go only with their organisation.
--
-- Adds only: one table, its policies and its trigger, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_cashflow_snapshots (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	week_of date not null check (extract(isodow from week_of) = 1),
	taken_on date not null check (taken_on between week_of and week_of + 6),
	opening_balance numeric(14, 2) not null,
	weeks jsonb not null check (jsonb_typeof(weeks) = 'array' and jsonb_array_length(weeks) = 13),
	taken_at timestamptz not null default now(),
	unique (organisation_id, week_of)
);

alter table public.books_cashflow_snapshots enable row level security;

drop policy if exists "people with books read snapshots" on public.books_cashflow_snapshots;
create policy "people with books read snapshots" on public.books_cashflow_snapshots for select
	using (public.can_use_organisation_module(organisation_id, 'books'));

drop policy if exists "people with books add snapshots" on public.books_cashflow_snapshots;
create policy "people with books add snapshots" on public.books_cashflow_snapshots for insert
	with check (public.can_use_organisation_module(organisation_id, 'books'));

create or replace function public.books_cashflow_snapshot_is_never_rewritten()
returns trigger
language plpgsql
as $$
begin
	raise exception 'A cashflow snapshot is kept as it stood and is never rewritten.' using errcode = '42501';
end;
$$;

drop trigger if exists books_cashflow_snapshots_never_rewritten on public.books_cashflow_snapshots;
create trigger books_cashflow_snapshots_never_rewritten
	before update on public.books_cashflow_snapshots
	for each row execute function public.books_cashflow_snapshot_is_never_rewritten();

commit;

notify pgrst, 'reload schema';
