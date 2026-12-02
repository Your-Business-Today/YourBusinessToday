-- 0306: a client is told in writing when its service ends, with the dates its data comes back and is deleted.
--
-- Task f06a2c44 (Jeremy, 2 Dec 2026): when the last date of every billing schedule that bills a client
-- organisation is recorded, YBT drafts the confirmation MSA 13 and Schedule 4 promise, every date worked
-- out from the client's own countersigned Schedule 4. With no countersigned schedule on file it is held
-- for staff, not sent. Staff send a draft with one press until an administrator switches on
-- service_end_confirmation_sending, after which the daily run sends each draft by itself. A copy goes to
-- consulting@, and the row keeps the email as it was sent: the organisation's sent log of it.
--
-- One confirmation per organisation and end date; a draft whose end date moves is withdrawn and a new one
-- drafted. The limits mirror src/lib/server/serviceEnding/serviceEndConfirmationRecord.ts, which checks
-- every value before it is written.
--
-- Adds only: two new tables. Nothing that exists is altered. Safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.service_end_confirmations (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	ends_on date not null,
	state text not null check (state in ('held', 'drafted', 'sent', 'withdrawn')),
	held_reason text not null default '' check (char_length(held_reason) <= 500),
	notice_on date,
	last_invoice_on date,
	export_until date,
	final_export_by date,
	deletion_on date,
	accounts_close_on date,
	deletion_days_after_export integer check (deletion_days_after_export between 1 and 365),
	recipient_contact_id uuid references public.client_contacts (id) on delete set null,
	recipient_name text check (char_length(recipient_name) between 1 and 200),
	recipient_email text check (char_length(recipient_email) between 3 and 254),
	subject text check (char_length(subject) between 1 and 200),
	body text check (char_length(body) between 1 and 5000),
	recorded_at timestamptz not null default now(),
	sent_at timestamptz,
	sent_by uuid references auth.users (id) on delete set null,
	unique (organisation_id, ends_on)
);

create index if not exists service_end_confirmations_by_state
	on public.service_end_confirmations (state, recorded_at);

create table if not exists public.service_end_confirmation_sending (
	is_the_one_row boolean primary key default true check (is_the_one_row),
	is_automatic boolean not null default false,
	switched_by uuid references auth.users (id) on delete set null,
	switched_at timestamptz
);

insert into public.service_end_confirmation_sending (is_the_one_row) values (true) on conflict do nothing;

alter table public.service_end_confirmations enable row level security;
alter table public.service_end_confirmation_sending enable row level security;

drop policy if exists "staff read service end confirmations" on public.service_end_confirmations;
create policy "staff read service end confirmations" on public.service_end_confirmations
	for select using (public.is_administrator());

drop policy if exists "staff read service end confirmation sending" on public.service_end_confirmation_sending;
create policy "staff read service end confirmation sending" on public.service_end_confirmation_sending
	for select using (public.is_administrator());

commit;

notify pgrst, 'reload schema';
