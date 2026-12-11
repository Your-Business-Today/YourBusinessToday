-- 0352: a finalised period keeps its trial balance, profit and loss and balance sheet as dated documents that never change.
--
-- Story: "as a director, I want a Reports section in Accounts and to finalise a period, so that its figures are fixed
-- and kept". A sitting director finalises a month, a quarter or a financial year that has ended; the books are closed
-- to its last month as well, and the three statements are kept as they stood (src/lib/data/books/finalising/).
--
--   period_kind        month, quarter or year.
--   period_start/end   the first and last day it covers; the last is a month's last day.
--   finalised_by_*     the sitting director who finalised it, by account and by name as it stood.
--   trial_balance, profit_and_loss, balance_sheet
--                      each statement as the Reports section showed it: title, caption, columns and rows.
--
-- A period is finalised once and never moves back: people with books may read and add one, nobody may change or
-- remove one (a trigger refuses every update and delete, the service's too), and rows go only with their organisation.
--
-- Adds only: one table, its policies and its trigger, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_finalised_periods (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	period_kind text not null check (period_kind in ('month', 'quarter', 'year')),
	period_start date not null check (extract(day from period_start) = 1),
	period_end date not null check (period_end >= period_start and extract(day from period_end + 1) = 1),
	finalised_by_account_id uuid not null,
	finalised_by_name text not null check (char_length(finalised_by_name) between 1 and 200),
	finalised_at timestamptz not null default now(),
	trial_balance jsonb not null check (jsonb_typeof(trial_balance) = 'object'),
	profit_and_loss jsonb not null check (jsonb_typeof(profit_and_loss) = 'object'),
	balance_sheet jsonb not null check (jsonb_typeof(balance_sheet) = 'object'),
	unique (organisation_id, period_kind, period_start)
);

alter table public.books_finalised_periods enable row level security;

drop policy if exists "people with books read finalised periods" on public.books_finalised_periods;
create policy "people with books read finalised periods" on public.books_finalised_periods for select
	using (public.can_use_organisation_module(organisation_id, 'books'));

drop policy if exists "people with books add finalised periods" on public.books_finalised_periods;
create policy "people with books add finalised periods" on public.books_finalised_periods for insert
	with check (public.can_use_organisation_module(organisation_id, 'books'));

create or replace function public.books_finalised_period_never_changes()
returns trigger
language plpgsql
as $$
begin
	raise exception 'A finalised period is kept as it was finalised and never changes.' using errcode = '42501';
end;
$$;

drop trigger if exists books_finalised_periods_never_change on public.books_finalised_periods;
create trigger books_finalised_periods_never_change
	before update or delete on public.books_finalised_periods
	for each row execute function public.books_finalised_period_never_changes();

commit;

notify pgrst, 'reload schema';
