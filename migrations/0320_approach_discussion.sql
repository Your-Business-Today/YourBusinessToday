-- 0320: the discussion on each approach email, where people and their Claudes craft it before it goes.
--
-- James, 5 Dec 2026 (story 7d5156b3, piece d60b880d): "we need the ability like tasks to have an agent to agent
-- discussion about an email, crafting it bit by bit to be the perfect email, if its only 25 a day going out we can
-- get those 25 to be perfect". Each message hangs on the email it is about. What a person types on the Pipeline is
-- posted through the site and what a Claude says through the connector; a rewrite of the email leaves a message
-- holding the wording it replaced, so every version stays readable, and a move in the ranking can leave its reason.
--
-- The limits mirror src/lib/data/approachDiscussion/discussionRules.ts, which the door checks first; the wording a
-- rewrite replaced keeps to the limits of prospect_approaches (0301).
--
-- Adds only: a new table, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.approach_discussion_messages (
	id uuid primary key default gen_random_uuid(),
	approach_id uuid not null references public.prospect_approaches (id) on delete cascade,
	kind text not null default 'said',
	body text not null,
	posted_via text not null default 'site',
	author_account_id uuid references auth.users (id) on delete set null,
	replaced_subject text,
	replaced_body text,
	created_at timestamptz not null default now()
);

alter table public.approach_discussion_messages drop constraint if exists approach_discussion_messages_kind;
alter table public.approach_discussion_messages add constraint approach_discussion_messages_kind
	check (kind in ('said', 'redrafted', 'ranked'));

alter table public.approach_discussion_messages drop constraint if exists approach_discussion_messages_body_length;
alter table public.approach_discussion_messages add constraint approach_discussion_messages_body_length
	check (char_length(body) between 1 and 2000);

alter table public.approach_discussion_messages drop constraint if exists approach_discussion_messages_posted_via;
alter table public.approach_discussion_messages add constraint approach_discussion_messages_posted_via
	check (posted_via in ('site', 'claude'));

alter table public.approach_discussion_messages drop constraint if exists approach_discussion_messages_replaced_subject_length;
alter table public.approach_discussion_messages add constraint approach_discussion_messages_replaced_subject_length
	check (replaced_subject is null or char_length(replaced_subject) between 1 and 200);

alter table public.approach_discussion_messages drop constraint if exists approach_discussion_messages_replaced_body_length;
alter table public.approach_discussion_messages add constraint approach_discussion_messages_replaced_body_length
	check (replaced_body is null or char_length(replaced_body) between 1 and 5000);

create index if not exists approach_discussion_messages_by_approach
	on public.approach_discussion_messages (approach_id, created_at);

alter table public.approach_discussion_messages enable row level security;

drop policy if exists "project managers manage approach discussion" on public.approach_discussion_messages;
create policy "project managers manage approach discussion" on public.approach_discussion_messages
	for all using (public.is_project_manager()) with check (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
