-- 0506: whatever is said to a person lands in their Waiting on you until they have seen it or answered.
--
-- Task "Can every reply, new task or ask involving Nigel land in his Waiting on me" (ada906ad, 18 Dec 2026).
-- An answer to someone's question showed nowhere for them once the thread said nobody was waiting: on a
-- development task the next move is the build's, a question posted without waitingOn is nobody's, and the
-- bell's notices are cleared when the task is done. Now three things are "said to you":
--
--   an answer     a message by someone else after your own last word on a goal or task, when that last
--                 word was an ask (it named someone it waits on);
--   addressed     a message by someone else that opens with your name ("Nigel, ..." or "Hi Nigel, ...");
--   given         a task assigned to you by someone else.
--
-- Each stays until you speak on that goal or task, or mark it seen. Only the last 14 days are read, the
-- limit kept in src/lib/data/saidToYou.ts and passed in.
--
--   said_to_you_sightings   when an account last marked a goal or task seen.
--   said_to_person(...)     what is said to one person on these projects since a day, newest first.
--
-- Additive and safe to run twice: one new table and one new function, nothing existing is changed.

begin;

set local lock_timeout = '10s';

create table if not exists public.said_to_you_sightings (
	id uuid primary key default gen_random_uuid(),
	account_id uuid not null references auth.users (id) on delete cascade,
	goal_id uuid references public.goals (id) on delete cascade,
	task_id uuid references public.tasks (id) on delete cascade,
	seen_at timestamptz not null default now(),
	constraint said_to_you_sightings_one_subject check ((goal_id is null) <> (task_id is null))
);

create unique index if not exists said_to_you_sightings_once_per_subject
	on public.said_to_you_sightings (account_id, coalesce(task_id, goal_id));

alter table public.said_to_you_sightings enable row level security;

drop policy if exists "accounts keep their own sightings" on public.said_to_you_sightings;
create policy "accounts keep their own sightings" on public.said_to_you_sightings
	for all using (account_id = auth.uid()) with check (account_id = auth.uid());

create or replace function public.said_to_person(
	person_ids uuid[],
	title_name text,
	since timestamptz,
	project_ids uuid[],
	include_internal boolean
)
returns table (
	id uuid,
	reason text,
	goal_id uuid,
	task_id uuid,
	subject_title text,
	task_status text,
	project_id uuid,
	project_name text,
	author_account_id uuid,
	body text,
	created_at timestamptz
)
language sql
stable
set search_path to 'public'
as $$
	with last_word as (
		select coalesce(task_id, goal_id) as subject_id,
			max(created_at) as said_at,
			max(created_at) filter (where awaiting_account_id is not null) as asked_at
		from conversation_messages
		where author_account_id = any (person_ids)
		group by 1
	),
	seen as (
		select coalesce(task_id, goal_id) as subject_id, max(seen_at) as seen_at
		from said_to_you_sightings
		where account_id = any (person_ids)
		group by 1
	),
	greeting as (
		select '^\W*((hi|hello|dear|morning|afternoon|thanks)\W+)?'
			|| regexp_replace(title_name, '([^[:alnum:]])', '\\\1', 'g') || '\M' as pattern
	),
	said as (
		select m.id,
			case when word.asked_at is not null and word.asked_at = word.said_at then 'answer' else 'addressed' end as reason,
			m.goal_id, m.task_id, m.author_account_id, m.body, m.created_at
		from conversation_messages as m
		left join last_word as word on word.subject_id = coalesce(m.task_id, m.goal_id)
		left join seen on seen.subject_id = coalesce(m.task_id, m.goal_id)
		cross join greeting
		where m.created_at >= since
			and m.author_account_id <> all (person_ids)
			and (m.awaiting_account_id is null or m.awaiting_account_id <> all (person_ids))
			and (include_internal or not m.is_internal)
			and m.created_at > coalesce(word.said_at, '-infinity')
			and m.created_at > coalesce(seen.seen_at, '-infinity')
			and (
				(word.asked_at is not null and word.asked_at = word.said_at)
				or (title_name is not null and title_name <> '' and m.body ~* greeting.pattern)
			)
		union all
		select e.id, 'given', null, e.task_id, e.actor_account_id, coalesce(e.detail, ''), e.created_at
		from project_events as e
		left join last_word as word on word.subject_id = e.task_id
		left join seen on seen.subject_id = e.task_id
		where e.kind = 'task_assigned'
			and e.for_account_id = any (person_ids)
			and (e.actor_account_id is null or e.actor_account_id <> all (person_ids))
			and e.created_at >= since
			and e.created_at > coalesce(word.said_at, '-infinity')
			and e.created_at > coalesce(seen.seen_at, '-infinity')
	)
	select said.id, said.reason, said.goal_id, said.task_id,
		coalesce(tasks.title, goals.title) as subject_title,
		tasks.status as task_status,
		projects.id as project_id,
		projects.name as project_name,
		said.author_account_id, said.body, said.created_at
	from said
	left join tasks on tasks.id = said.task_id
	left join goals on goals.id = said.goal_id
	join projects on projects.id = coalesce(tasks.project_id, goals.project_id)
	where projects.id = any (project_ids)
	order by said.created_at desc;
$$;

commit;
