-- 0390: a project's error log, and the key its own system reports errors with.
--
-- Story: "As someone who looks after a client's portal, I want every error it throws to show on its project in
-- YBT with a notice, so that I fix it before the client tells me" (task 91f19f39, chunk "The error log on a
-- project", 9990bd31). YBT keeps its own log and adds no third-party error service.
--
--   project_error_keys  the one key a project's own system reports with, kept only as its SHA-256: the key
--                       itself is shown once, when it is made, and making another replaces it.
--   project_errors      one line per distinct error of a project: what failed and where, how many times, when
--                       it was first and last seen, the release and signed-in role of its latest report, and
--                       whether it is open or resolved. The same error reported again is the same line: the
--                       fingerprint is what failed and where, and record_project_error counts it in, so a
--                       resolved error that happens again is open again.
--
-- A report never carries a client's record contents or personal details: the door keeps only these columns.
-- The limits mirror src/lib/data/projectErrors/projectErrorRules.ts, and projectErrorsMigration.test.ts holds
-- them to the same values.
--
-- The people on a project read its log. Only the service role writes: the door checks the key first, and the
-- site checks the owner before making a key.
--
-- Adds only: two new tables and one function, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.project_error_keys (
	project_id uuid primary key references public.projects (id) on delete cascade,
	key_hash text not null check (key_hash ~ '^[0-9a-f]{64}$'),
	made_by uuid references auth.users (id) on delete set null,
	made_at timestamptz not null default now()
);

alter table public.project_error_keys enable row level security;

drop policy if exists "the people on a project see when its error key was made" on public.project_error_keys;
create policy "the people on a project see when its error key was made" on public.project_error_keys
	for select using (public.can_reach_project(project_id));

create table if not exists public.project_errors (
	id uuid primary key default gen_random_uuid(),
	project_id uuid not null references public.projects (id) on delete cascade,
	what_failed text not null check (char_length(what_failed) between 1 and 500),
	where_failed text not null check (char_length(where_failed) between 1 and 500),
	fingerprint text generated always as (md5(where_failed || E'\n' || what_failed)) stored,
	release text not null default '' check (char_length(release) <= 100),
	signed_in_role text not null default '' check (char_length(signed_in_role) <= 100),
	occurrence_count bigint not null default 1 check (occurrence_count >= 1),
	first_seen_at timestamptz not null default now(),
	last_seen_at timestamptz not null default now(),
	status text not null default 'open' check (status in ('open', 'resolved')),
	resolved_at timestamptz,
	resolved_by uuid references auth.users (id) on delete set null,
	unique (project_id, fingerprint)
);

create index if not exists project_errors_latest on public.project_errors (project_id, last_seen_at desc);

alter table public.project_errors enable row level security;

drop policy if exists "the people on a project read its errors" on public.project_errors;
create policy "the people on a project read its errors" on public.project_errors
	for select using (public.can_reach_project(project_id));

create or replace function public.record_project_error(
	project uuid,
	what text,
	at_where text,
	seen_at timestamptz,
	release_name text,
	role_name text
)
returns uuid
language sql
security invoker
set search_path = public
as $$
	insert into public.project_errors as kept (project_id, what_failed, where_failed, release, signed_in_role, first_seen_at, last_seen_at)
	values (project, what, at_where, release_name, role_name, seen_at, seen_at)
	on conflict (project_id, fingerprint) do update set
		occurrence_count = kept.occurrence_count + 1,
		first_seen_at = least(kept.first_seen_at, excluded.first_seen_at),
		last_seen_at = greatest(kept.last_seen_at, excluded.last_seen_at),
		release = excluded.release,
		signed_in_role = excluded.signed_in_role,
		status = 'open',
		resolved_at = null,
		resolved_by = null
	returning id;
$$;

revoke all on function public.record_project_error(uuid, text, text, timestamptz, text, text) from public, anon, authenticated;
grant execute on function public.record_project_error(uuid, text, text, timestamptz, text, text) to service_role;

commit;

notify pgrst, 'reload schema';
