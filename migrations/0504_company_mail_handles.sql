-- 0504: each organisation chooses a handle, and mail to <handle>@mail.yourbusiness.today reaches YBT as the company's.
--
-- Task "The route is proved and the handle chosen" (cc40340f, step 1 of story 6bde9e8a, 18 Dec 2026). James decided
-- (17 Dec 2026) that a company's address is <handle>@mail.yourbusiness.today. Resend receives the subdomain and posts
-- each email to /api/inbound-email, which reads its recipients: reply.yourbusiness.today is an approach reply as
-- before (0497), mail.yourbusiness.today is a company's, and any other domain is not ours and is left alone.
--
--   organisation_mail_handles   the one handle an organisation chose: 3 to 30 lower-case letters, digits or hyphens,
--                               starting and ending with a letter or digit, unique across YBT. A manager chooses it
--                               once; only staff change it. The limits mirror src/lib/data/mailHandles/mailHandleRules.ts.
--   received_company_emails     one row for each handle an email was addressed to: the organisation holding that
--                               handle, or none with held_because no_handle, so staff see it and nothing bounces.
--                               Read by staff only until the company's inbox (task "Mail arrives") opens it to the
--                               organisation's people.
--
-- Additive and safe to re-run: two new tables only, nothing existing is changed.

begin;

set local lock_timeout = '10s';

create table if not exists public.organisation_mail_handles (
	organisation_id uuid primary key references public.organisations (id) on delete cascade,
	handle text not null check (handle ~ '^[a-z0-9]([a-z0-9-]{1,28})[a-z0-9]$'),
	chosen_by_account_id uuid references auth.users (id) on delete set null,
	chosen_at timestamptz not null default now(),
	constraint organisation_mail_handles_one_organisation_per_handle unique (handle)
);

alter table public.organisation_mail_handles enable row level security;

drop policy if exists "people read their organisations' handle" on public.organisation_mail_handles;
create policy "people read their organisations' handle" on public.organisation_mail_handles
	for select using (public.can_reach_organisation(organisation_id));

drop policy if exists "organisation managers choose a handle" on public.organisation_mail_handles;
create policy "organisation managers choose a handle" on public.organisation_mail_handles
	for insert with check (public.can_manage_organisation(organisation_id));

drop policy if exists "staff change a handle" on public.organisation_mail_handles;
create policy "staff change a handle" on public.organisation_mail_handles
	for update using (public.is_staff_account(auth.uid())) with check (public.is_staff_account(auth.uid()));

create table if not exists public.received_company_emails (
	id uuid primary key default gen_random_uuid(),
	resend_email_id text not null,
	handle text not null check (char_length(handle) between 1 and 64),
	organisation_id uuid references public.organisations (id) on delete cascade,
	from_email text not null,
	to_emails text[] not null default '{}',
	subject text not null default '',
	text_body text not null default '',
	received_at timestamptz not null default now(),
	held_because text check (held_because in ('no_handle')),
	constraint received_company_emails_once_per_handle unique (resend_email_id, handle),
	constraint received_company_emails_held_or_placed check ((organisation_id is null) = (held_because is not null))
);

create index if not exists received_company_emails_by_organisation on public.received_company_emails (organisation_id, received_at desc);

alter table public.received_company_emails enable row level security;

drop policy if exists "staff read company mail received" on public.received_company_emails;
create policy "staff read company mail received" on public.received_company_emails
	for select using (public.is_staff_account(auth.uid()));

commit;

notify pgrst, 'reload schema';
