-- 0495: any organisation's mailbox is triaged, its emails filed under that organisation's own records.
--
-- Until now triage worked one inbox, consulting@yourbusiness.today, and filed
-- its emails under Your Business Today's clients and leads (0256, 0257). Task
-- "Triage for any company's mailbox" (16 Dec 2026): a person's Claude triages a
-- named mailbox of any organisation and files each email under that
-- organisation's own customer, supplier or lead, or raises a task or to-do.
--
--   organisation_mailboxes            a mailbox an organisation has named for
--                                     triage. One mailbox belongs to one
--                                     organisation, kept in lower case.
--   email_triage_decisions.organisation_id
--                                     the organisation whose mailbox it was, so
--                                     the people of that organisation keep its
--                                     decisions. Decisions already held are the
--                                     consulting inbox's, so Your Business
--                                     Today's.
--   filed_emails.books_customer_id    an email filed under one of the
--   filed_emails.books_supplier_id    organisation's customers or suppliers.
--   filed_emails.organisation_id      the organisation whose records it was
--                                     filed under, so its people reach it.
--
-- consulting@yourbusiness.today is named by nobody, so staff triage it as before,
-- under our own clients and leads with the people register behind them. The
-- limits mirror src/lib/data/organisationMailboxRules.ts.
--
-- Additive and safe to re-run: new table, new optional columns, rows with no
-- organisation given Your Business Today's, and the one-thing check widened to
-- the two new columns (every row already held names one of the old three, so it
-- still holds). Nothing is dropped, renamed or deleted.

begin;

set local lock_timeout = '10s';

create table if not exists public.organisation_mailboxes (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	mailbox text not null check (char_length(mailbox) between 3 and 320 and mailbox = lower(mailbox)),
	named_by_account_id uuid references auth.users (id) on delete set null,
	named_at timestamptz not null default now(),
	constraint organisation_mailboxes_one_organisation_per_mailbox unique (mailbox)
);

create index if not exists organisation_mailboxes_by_organisation on public.organisation_mailboxes (organisation_id, mailbox);

alter table public.organisation_mailboxes enable row level security;

drop policy if exists "people read their organisations' mailboxes" on public.organisation_mailboxes;
create policy "people read their organisations' mailboxes" on public.organisation_mailboxes
	for select using (public.can_reach_organisation(organisation_id));

drop policy if exists "organisation managers name mailboxes" on public.organisation_mailboxes;
create policy "organisation managers name mailboxes" on public.organisation_mailboxes
	for all using (public.can_manage_organisation(organisation_id)) with check (public.can_manage_organisation(organisation_id));

alter table public.email_triage_decisions
	add column if not exists organisation_id uuid references public.organisations (id) on delete cascade;

update public.email_triage_decisions
set organisation_id = public.your_business_today_organisation_id()
where organisation_id is null;

create index if not exists email_triage_decisions_by_organisation on public.email_triage_decisions (organisation_id, mailbox);

drop policy if exists "people triage their organisations' mailboxes" on public.email_triage_decisions;
create policy "people triage their organisations' mailboxes" on public.email_triage_decisions
	for all
	using (organisation_id is not null and public.can_reach_organisation(organisation_id))
	with check (organisation_id is not null and public.can_reach_organisation(organisation_id));

alter table public.filed_emails
	add column if not exists books_customer_id uuid references public.books_customers (id) on delete cascade;
alter table public.filed_emails
	add column if not exists books_supplier_id uuid references public.books_suppliers (id) on delete cascade;
alter table public.filed_emails
	add column if not exists organisation_id uuid references public.organisations (id) on delete cascade;

alter table public.filed_emails drop constraint if exists filed_emails_filed_against_one_thing;
alter table public.filed_emails add constraint filed_emails_filed_against_one_thing
	check (num_nonnulls(client_id, task_id, todo_id, books_customer_id, books_supplier_id) = 1);

create unique index if not exists filed_emails_once_per_customer
	on public.filed_emails (books_customer_id, lower(mailbox), gmail_message_id) where books_customer_id is not null;

create unique index if not exists filed_emails_once_per_supplier
	on public.filed_emails (books_supplier_id, lower(mailbox), gmail_message_id) where books_supplier_id is not null;

drop policy if exists "people keep their organisations' filed emails" on public.filed_emails;
create policy "people keep their organisations' filed emails" on public.filed_emails
	for all
	using (organisation_id is not null and public.can_reach_organisation(organisation_id))
	with check (organisation_id is not null and public.can_reach_organisation(organisation_id));

commit;

notify pgrst, 'reload schema';
