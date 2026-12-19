-- 0508: a company reads the mail sent to its address in its own Inbox, with the attachments it carried.
--
-- Task "Mail arrives" (77a35e4d, step 2 of story 6bde9e8a, 19 Dec 2026). 0504 kept each email sent to
-- <handle>@mail.yourbusiness.today for the company holding the handle, read by staff alone. James decided
-- (18 Dec 2026) that a company's mail is kept like any inbox: each email and its attachments stay until the company
-- deletes them, or until the organisation's data is deleted, and nothing deletes them by itself.
--
--   received_company_emails             now read, and deleted, by the people of the company it was kept for.
--   received_company_email_attachments  each file an email carried, at its place in the email: its name, kind and
--                                       size, and where the private bucket keeps it. Written once its file is kept,
--                                       read by the company's people, gone with its email.
--   company-mail-attachments            the private bucket. No policy opens it: the site signs a ten-minute link for
--                                       a reader the rows above let in. 40 MB, the largest email Resend receives.
--   organisation_mailboxes              each handle already chosen has its address named for triage, as a handle
--                                       chosen from now on does, so triage, filing and tagging work on it unchanged.
--
-- Additive and safe to re-run: one new table, new policies, a bucket and mailbox rows inserted only where missing.

begin;

set local lock_timeout = '10s';

drop policy if exists "people read their organisations' mail" on public.received_company_emails;
create policy "people read their organisations' mail" on public.received_company_emails
	for select using (organisation_id is not null and public.can_reach_organisation(organisation_id));

drop policy if exists "people delete their organisations' mail" on public.received_company_emails;
create policy "people delete their organisations' mail" on public.received_company_emails
	for delete using (organisation_id is not null and public.can_reach_organisation(organisation_id));

create table if not exists public.received_company_email_attachments (
	id uuid primary key default gen_random_uuid(),
	email_id uuid not null references public.received_company_emails (id) on delete cascade,
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	position integer not null check (position between 1 and 100),
	filename text not null check (char_length(filename) between 1 and 255),
	content_type text not null check (char_length(content_type) between 1 and 255),
	byte_count bigint not null check (byte_count between 0 and 41943040),
	storage_path text not null unique,
	kept_at timestamptz not null default now(),
	constraint received_company_email_attachments_once_per_place unique (email_id, position)
);

create index if not exists received_company_email_attachments_by_organisation
	on public.received_company_email_attachments (organisation_id, email_id);

alter table public.received_company_email_attachments enable row level security;

drop policy if exists "people read their organisations' mail attachments" on public.received_company_email_attachments;
create policy "people read their organisations' mail attachments" on public.received_company_email_attachments
	for select using (public.can_reach_organisation(organisation_id));

insert into storage.buckets (id, name, public, file_size_limit)
values ('company-mail-attachments', 'company-mail-attachments', false, 41943040)
on conflict (id) do nothing;

insert into public.organisation_mailboxes (organisation_id, mailbox, named_by_account_id)
select handle.organisation_id, handle.handle || '@mail.yourbusiness.today', handle.chosen_by_account_id
from public.organisation_mail_handles handle
on conflict (mailbox) do nothing;

commit;

notify pgrst, 'reload schema';
