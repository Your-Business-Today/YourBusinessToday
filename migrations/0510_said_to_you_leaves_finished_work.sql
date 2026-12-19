-- 0510: nothing said on a finished task or goal is kept as "Said to you, not seen yet".
--
-- Task "FIX: Said to you, not seen yet keeps what was said on a done task or a met goal" (f780443e,
-- 19 Dec 2026). The bell has cleared a done task's notifications since 0060; the list 0506 added read the
-- conversation and the assignments without looking at the task's status or the goal's, so what was said on
-- finished work stayed until someone marked it seen. said_to_person now leaves out a done task and a goal
-- that is met or dropped. Nothing else in it changes.
--
-- Safe to run twice: one function restated, no table or row touched.

begin;

set local lock_timeout = '10s';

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
		and (tasks.id is null or tasks.status <> 'done')
		and (goals.id is null or goals.status = 'open')
	order by said.created_at desc;
$$;

commit;
