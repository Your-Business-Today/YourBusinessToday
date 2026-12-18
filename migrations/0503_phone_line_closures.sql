-- 0503: a phone line can be closed for some days, such as a Christmas shutdown, so Ellie answers every call on them
-- as she does out of hours. Additive and safe to run twice.

create table if not exists public.phone_line_closures (
	id uuid primary key default gen_random_uuid(),
	phone_line_id uuid not null references public.phone_lines (id) on delete cascade,
	first_day date not null,
	last_day date not null,
	reason text not null check (char_length(reason) between 1 and 120),
	added_at timestamptz not null default now(),
	constraint phone_line_closures_days_in_order check (first_day <= last_day)
);

create index if not exists phone_line_closures_by_line on public.phone_line_closures (phone_line_id, first_day);

alter table public.phone_line_closures enable row level security;

drop policy if exists "staff read phone line closures" on public.phone_line_closures;
create policy "staff read phone line closures" on public.phone_line_closures for select using (public.is_project_manager());
drop policy if exists "administrators keep phone line closures" on public.phone_line_closures;
create policy "administrators keep phone line closures" on public.phone_line_closures
	for all using (public.is_administrator()) with check (public.is_administrator());
