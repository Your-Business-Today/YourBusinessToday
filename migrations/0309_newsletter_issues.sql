-- 0309: YBT Weekly written over the connector, approved, and sent by YBT itself to the mailing list.
--
-- James, 3 Dec 2026 (task 748a1418): "add a newsletter and signup ... so we can write the
-- newsletter with mcp and send it out to the mailing list and people can sign up etc". On his
-- choice of that day, YBT sends the newsletter itself through Resend rather than beehiiv.
--
-- newsletter_sign_ups (0260) becomes the mailing list: each address keeps the wording it agreed
-- to and where it signed up, a token for its own unsubscribe link, and when it left.
-- forwarded_to_newsletter_at stays, unread, from the beehiiv days.
--
-- newsletter_issues holds each issue: drafted by a Claude, approved by an administrator, then
-- sent. newsletter_sendings holds one row per address an issue went to, so a send that stops
-- part way carries on without writing to anyone twice.
--
-- The limits mirror src/lib/data/newsletter/newsletterIssueRules.ts, which the door checks first.
--
-- Adds only: new columns with defaults and new tables. Safe to re-run.

begin;

alter table public.newsletter_sign_ups
	add column if not exists consent_wording text check (char_length(consent_wording) <= 1000),
	add column if not exists signed_up_from text check (char_length(signed_up_from) <= 100),
	add column if not exists unsubscribe_token uuid not null default gen_random_uuid(),
	add column if not exists unsubscribed_at timestamptz;

create unique index if not exists newsletter_sign_ups_unsubscribe_token on public.newsletter_sign_ups (unsubscribe_token);

create table if not exists public.newsletter_issues (
	id uuid primary key default gen_random_uuid(),
	subject text not null check (char_length(subject) between 1 and 150),
	preview_text text not null default '' check (char_length(preview_text) <= 200),
	body text not null check (char_length(body) between 1 and 20000),
	state text not null default 'draft' check (state in ('draft', 'approved', 'sent')),
	written_at timestamptz not null default now(),
	written_by uuid references auth.users (id) on delete set null,
	approved_at timestamptz,
	approved_by uuid references auth.users (id) on delete set null,
	sending_started_at timestamptz,
	sent_at timestamptz
);

create index if not exists newsletter_issues_latest on public.newsletter_issues (written_at desc);

create table if not exists public.newsletter_sendings (
	issue_id uuid not null references public.newsletter_issues (id) on delete cascade,
	sign_up_id uuid not null references public.newsletter_sign_ups (id) on delete cascade,
	delivery text not null check (delivery in ('sent', 'failed')),
	sent_at timestamptz not null default now(),
	primary key (issue_id, sign_up_id)
);

alter table public.newsletter_issues enable row level security;
alter table public.newsletter_sendings enable row level security;

drop policy if exists "project managers manage newsletter issues" on public.newsletter_issues;
create policy "project managers manage newsletter issues" on public.newsletter_issues
	for all using (public.is_project_manager()) with check (public.is_project_manager());

drop policy if exists "project managers read newsletter sendings" on public.newsletter_sendings;
create policy "project managers read newsletter sendings" on public.newsletter_sendings
	for select using (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
