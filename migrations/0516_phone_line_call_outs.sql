-- 0516: a call-out Ellie takes is accepted, finished or cancelled by the engineer who opens the link in their text, and
-- the caller is texted who accepted it and, the next day, asked for a review if they agreed to it on the call (task
-- 167bd076; Jeremy, 23 Dec 2026: all three texts, at most £10 a month, engineers accept by tapping a link).
--
--   phone_lines.review_link          where a line's review text sends the caller; no review text goes without one.
--   phone_line_call_outs             one row per call-out: Ellie's message, the caller's mobile, who accepted it and how
--                                    it ended. The message and the number are blanked 30 days after the call.
--   phone_line_call_out_engineers    each engineer texted about it, the token of their own link, and when they accepted.
--   phone_line_caller_texts          each text a caller was sent and how many texts it was charged as, so the month's
--                                    spending is held to its limit. Holds no number and no words.
--
-- Nothing is written here while a line's client_confirmation is off, as every line is today. The people on a line's
-- company read its call-outs and texts, as they read its calls; the engineers' tokens are read by the server alone.
-- Adds only: one column and three new tables. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.phone_lines add column if not exists review_link text
	check (review_link ~ '^https://' and char_length(review_link) <= 300);

create table if not exists public.phone_line_call_outs (
	id uuid primary key default gen_random_uuid(),
	phone_line_id uuid not null references public.phone_lines (id) on delete cascade,
	agent_call_id text not null unique check (char_length(agent_call_id) between 1 and 64),
	message text not null check (char_length(message) <= 1500),
	caller_number text check (caller_number ~ '^\+447[0-9]{9}$'),
	has_agreed_to_review boolean not null default false,
	taken_at timestamptz not null default now(),
	accepted_by text check (char_length(accepted_by) between 1 and 120),
	finished_at timestamptz,
	cancelled_at timestamptz,
	has_complaint boolean not null default false,
	review_texted_at timestamptz,
	check (finished_at is null or cancelled_at is null),
	check (finished_at is null or accepted_by is not null)
);

create index if not exists phone_line_call_outs_by_line on public.phone_line_call_outs (phone_line_id, taken_at desc);

create table if not exists public.phone_line_call_out_engineers (
	token uuid primary key default gen_random_uuid(),
	phone_line_id uuid not null references public.phone_lines (id) on delete cascade,
	call_out_id uuid not null references public.phone_line_call_outs (id) on delete cascade,
	name text not null check (char_length(name) between 1 and 120),
	number text not null check (number ~ '^\+[1-9][0-9]{6,14}$'),
	accepted_at timestamptz,
	unique (call_out_id, number)
);

create table if not exists public.phone_line_caller_texts (
	id uuid primary key default gen_random_uuid(),
	phone_line_id uuid not null references public.phone_lines (id) on delete cascade,
	agent_call_id text not null check (char_length(agent_call_id) between 1 and 64),
	kind text not null check (kind in ('taken', 'accepted', 'review')),
	text_parts integer not null check (text_parts between 1 and 10),
	texted_at timestamptz not null default now()
);

create index if not exists phone_line_caller_texts_by_time on public.phone_line_caller_texts (texted_at);

alter table public.phone_line_call_outs enable row level security;
alter table public.phone_line_call_out_engineers enable row level security;
alter table public.phone_line_caller_texts enable row level security;

drop policy if exists "people on the line's company read its call-outs" on public.phone_line_call_outs;
create policy "people on the line's company read its call-outs" on public.phone_line_call_outs for select using (
	exists (
		select 1 from public.phone_lines
		where phone_lines.id = phone_line_call_outs.phone_line_id
			and public.is_organisation_member(phone_lines.organisation_id)
	)
);

drop policy if exists "people on the line's company read its caller texts" on public.phone_line_caller_texts;
create policy "people on the line's company read its caller texts" on public.phone_line_caller_texts for select using (
	exists (
		select 1 from public.phone_lines
		where phone_lines.id = phone_line_caller_texts.phone_line_id
			and public.is_organisation_member(phone_lines.organisation_id)
	)
);

commit;

notify pgrst, 'reload schema';
