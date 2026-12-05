-- 0321: an approach email is lined up by a person, and the lined up emails go out through the working day.
--
-- James, 5 Dec 2026 (story 7d5156b3, piece 497bc15b): "you set an email as ready and they get sent throughout the
-- day maybe on an hourly ... function to check what is lined up to go ... the human in the loop work is the
-- refinement and ranking". A person lines an email up on the Pipeline; the hourly run sends what is lined up, in
-- ranked order and within the day's limit. Nothing is lined up by a Claude or by itself.
--
-- An email rewritten after it was lined up stands down: what goes is always the wording a person lined up.
--
-- Adds only: two columns that start empty, an index and a trigger. No existing row changes. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.prospect_approaches add column if not exists lined_up_at timestamptz;
alter table public.prospect_approaches add column if not exists lined_up_by uuid references auth.users (id) on delete set null;

create index if not exists prospect_approaches_lined_up
	on public.prospect_approaches (lined_up_at) where lined_up_at is not null;

create or replace function public.stand_down_rewritten_approach()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
	if new.subject is distinct from old.subject or new.body is distinct from old.body then
		new.lined_up_at := null;
		new.lined_up_by := null;
	end if;
	return new;
end;
$$;

drop trigger if exists stand_down_rewritten_approach on public.prospect_approaches;
create trigger stand_down_rewritten_approach
	before update on public.prospect_approaches
	for each row execute function public.stand_down_rewritten_approach();

commit;

notify pgrst, 'reload schema';
