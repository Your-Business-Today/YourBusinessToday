-- 0339: each deadline on an organisation's Deadlines page keeps when it was
-- warned of and when it was marked done, so a warning goes out once and a
-- deadline marked done stops warning.
--
-- company_deadline_marks holds one row per deadline of an organisation that
-- has been warned of or marked done: the deadline's key, the day it falls due,
-- the day its warning went (a to-do for each manager of the organisation),
-- and when and by whom it was marked done. A recurring deadline is a row per
-- day it falls due. The deadlines themselves are worked out by the site and
-- are not kept.
--
-- That organisation's people read the rows, once Deadlines is on, by the one
-- module rule. No policy lets the app write: the site writes through the
-- service role after its own check. Adds only: one new table and its rule.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

create table if not exists public.company_deadline_marks (
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	deadline_key text not null check (char_length(deadline_key) between 1 and 80),
	due_on date not null,
	warned_on date,
	done_at timestamptz,
	done_by uuid references auth.users (id) on delete set null,
	primary key (organisation_id, deadline_key, due_on)
);

alter table public.company_deadline_marks enable row level security;

drop policy if exists "people read the deadline marks of their organisations" on public.company_deadline_marks;
create policy "people read the deadline marks of their organisations" on public.company_deadline_marks
	for select using (public.can_use_organisation_module(organisation_id, 'deadlines'));

commit;

notify pgrst, 'reload schema';
