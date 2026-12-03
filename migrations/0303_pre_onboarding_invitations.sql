-- 0303: a prospect who replies to an approach is sent the pre-onboarding questions and a way to book.
--
-- James's story of 1 Dec 2026 (task 6e49fc24, piece 3d5a4f1f): "we need to do pre onboarding to feed
-- data into the intitial sales meeting ... these questions get sent via email from the ybt platform".
-- A Claude working the consulting inbox records a reply to an approach (0301). When the firm is
-- interested, one invitation is kept here. The daily run emails it the link to a page that needs no
-- sign-in, and one reminder when nothing is back. The page keeps the typed answers and the meeting
-- time the prospect chose, which the lead's own page then shows.
--
-- One prospect per meeting time: the unique index refuses a second booking of the same moment.
-- The limits mirror src/lib/data/preOnboarding/preOnboardingRules.ts, which the doors check first.
--
-- Adds only: a new table, nothing existing is changed. Safe to re-run.

begin;

create table if not exists public.pre_onboarding_invitations (
	id uuid primary key default gen_random_uuid(),
	approach_id uuid not null unique references public.prospect_approaches (id) on delete cascade,
	company_number text not null check (company_number ~ '^[A-Z0-9]{8}$'),
	client_id uuid references public.clients (id) on delete set null,
	to_email text not null check (char_length(to_email) between 3 and 254),
	reply_summary text not null check (char_length(reply_summary) between 1 and 500),
	replied_at timestamptz not null default now(),
	recorded_by uuid references auth.users (id) on delete set null,
	token uuid not null unique default gen_random_uuid(),
	invited_at timestamptz,
	reminded_at timestamptz,
	answered_at timestamptz,
	answers jsonb not null default '{}'::jsonb check (jsonb_typeof(answers) = 'object'),
	meeting_at timestamptz,
	meeting_place text check (meeting_place in ('video_call', 'their_premises'))
);

create unique index if not exists pre_onboarding_one_booking_a_time on public.pre_onboarding_invitations (meeting_at) where meeting_at is not null;
create index if not exists pre_onboarding_by_client on public.pre_onboarding_invitations (client_id);
create index if not exists pre_onboarding_waiting on public.pre_onboarding_invitations (invited_at) where answered_at is null;

alter table public.pre_onboarding_invitations enable row level security;

drop policy if exists "project managers manage pre-onboarding invitations" on public.pre_onboarding_invitations;
create policy "project managers manage pre-onboarding invitations" on public.pre_onboarding_invitations
	for all using (public.is_project_manager()) with check (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
