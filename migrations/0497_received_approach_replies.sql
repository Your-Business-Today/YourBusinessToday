-- 0497: a reply to an approach email arrives at the site by itself and is kept here.
--
-- Task "Receive replies at the platform and move the firm to Replied" (48da6082, chunk 1 of 15231696, 17 Dec 2026):
-- "Done when a reply sent from an outside address shows the firm at Replied with no Claude run in between." Resend
-- posts each email received at reply.yourbusiness.today to /api/inbound-email; the site reads it from Resend and keeps
-- one row for it, however often the webhook is sent again.
--
--   resend_email_id  Resend's id for the received email: the row is kept once for it.
--   forwarded_at     when the copy went to consulting@yourbusiness.today, so a person still reads it; null until then.
--   placed_at        when the reply was matched to the approach it answers or held; null until then.
--   approach_id      the approach it answers, with its firm's company_number; both null while it is held.
--   held_because     why it moved no firm: automatic (an out of office), no_approach or several_firms; null once matched.
--
-- Additive and safe to re-run: a new table only, nothing existing is changed.

begin;

set local lock_timeout = '10s';

create table if not exists public.received_approach_replies (
	id uuid primary key default gen_random_uuid(),
	resend_email_id text not null unique,
	from_email text not null,
	to_emails text[] not null default '{}',
	subject text not null default '',
	text_body text not null default '',
	received_at timestamptz not null default now(),
	forwarded_at timestamptz,
	placed_at timestamptz,
	approach_id uuid references public.prospect_approaches (id) on delete set null,
	company_number text,
	held_because text check (held_because in ('automatic', 'no_approach', 'several_firms'))
);

create index if not exists received_approach_replies_company on public.received_approach_replies (company_number) where company_number is not null;

alter table public.received_approach_replies enable row level security;

commit;

notify pgrst, 'reload schema';
