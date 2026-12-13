-- 0391: a new error tells the project's people, and resolving it clears the notice for everyone.
--
-- Story: "As someone who looks after a client's portal, I want every error it throws to show on its project in
-- YBT with a notice, so that I fix it before the client tells me" (task 91f19f39, chunk "Notices and
-- resolving", c14d61b7).
--
-- A notification may now be about a project error: notifications gains project_error_id, and the check that a
-- notification has one subject is widened to take it as a fourth. When a project's system reports an error YBT
-- has not seen, or one that was resolved happens again, the project's owner and every member get a bell
-- notification, as they do for a message on a task. A partial unique index keeps one unread notification per
-- person per error, so an error reported a thousand times rings once.
--
-- Marking an error resolved deletes its notifications, for everyone, as a task marked done deletes its own
-- (0060). The error stays in the log, resolved; if it happens again it is open again and rings again.
--
-- Adds only: a column, an index, a widened check, two functions and two triggers. No row is updated. The new key
-- takes a short lock on notifications, so the lock timeout gives up in seconds rather than queue the live site.
-- Safe to re-run.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

alter table public.notifications
	add column if not exists project_error_id uuid references public.project_errors (id) on delete cascade;

alter table public.notifications drop constraint if exists notifications_one_subject;
alter table public.notifications add constraint notifications_one_subject
	check (num_nonnulls(goal_id, task_id, chat_room_id, project_error_id) = 1);

create unique index if not exists notifications_one_unread_per_project_error
	on public.notifications (recipient_id, project_error_id)
	where project_error_id is not null and not is_read;

create or replace function public.tell_project_of_error()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
begin
	if tg_op = 'UPDATE' and not (old.status = 'resolved' and new.status = 'open') then
		return new;
	end if;
	insert into public.notifications (recipient_id, project_error_id)
	select people.account_id, new.id
	from (
		select owner_id as account_id from public.projects where id = new.project_id
		union
		select account_id from public.project_members where project_id = new.project_id
	) as people
	join public.profiles profile on profile.id = people.account_id
	on conflict (recipient_id, project_error_id) where project_error_id is not null and not is_read do nothing;
	return new;
end;
$$;

drop trigger if exists project_error_tells_project on public.project_errors;
create trigger project_error_tells_project
	after insert or update of status on public.project_errors
	for each row execute function public.tell_project_of_error();

create or replace function public.clear_notifications_on_error_resolved()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
begin
	if new.status <> 'resolved' or old.status = 'resolved' then
		return new;
	end if;
	delete from public.notifications where project_error_id = new.id;
	return new;
end;
$$;

drop trigger if exists resolved_error_clears_notifications on public.project_errors;
create trigger resolved_error_clears_notifications
	after update of status on public.project_errors
	for each row execute function public.clear_notifications_on_error_resolved();

commit;

notify pgrst, 'reload schema';
