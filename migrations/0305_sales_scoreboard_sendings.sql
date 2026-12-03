-- 0305: the Monday sales scoreboard is emailed to the directors once a week, and the week it went is kept here.
--
-- James's story of 1 Dec 2026 (task 6e49fc24, piece fd3825f6): "all three directors can see every Monday what
-- happened". The scoreboard's run is knocked more than once on a Monday morning, so a second knock that finds the
-- week here sends nothing. Nothing in it is personal: the week, when it went and to how many directors.
--
-- Adds only: a new table, nothing existing is changed. Safe to re-run.

begin;

create table if not exists public.sales_scoreboard_sendings (
	week_monday date primary key check (extract(isodow from week_monday) = 1),
	sent_at timestamptz not null default now(),
	recipient_count integer not null check (recipient_count between 1 and 100)
);

alter table public.sales_scoreboard_sendings enable row level security;

drop policy if exists "project managers read scoreboard sendings" on public.sales_scoreboard_sendings;
create policy "project managers read scoreboard sendings" on public.sales_scoreboard_sendings
	for select using (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
