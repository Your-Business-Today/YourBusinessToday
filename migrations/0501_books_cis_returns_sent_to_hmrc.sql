-- 0501: a tax month's CIS300 sent to HMRC through its Transaction Engine, with where it stands and HMRC's answer.
--
-- Story ea63d729, chunk 8cbd4183: "Send the monthly CIS300 through HMRC's Transaction Engine" (James, 17 Dec 2026:
-- "why cant YBT file VAT and CIS, lets get going on whatever process"). The return worked out on the books' CIS page
-- (0452) is sent as HMRC's GovTalk message with its IRmark. The Transaction Engine acknowledges it with a correlation
-- id and an address to ask again at; asking again brings HMRC's answer. An accepted return is marked filed as before.
--
--   books_cis_return_submissions   one row per sending: the tax month, the correlation id, where to ask again and how
--                                  often, waiting, accepted or refused, HMRC's words, the IRmark sent, and whether
--                                  it went to HMRC's test service. A month has at most one sending waiting or accepted.
--
-- The limits mirror src/lib/data/books/cis/govTalk/cisReturnSubmission.ts. Written by the server only, after the books
-- module check; people with books read them. Adds one table. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_cis_return_submissions (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	tax_month text not null check (tax_month ~ '^[0-9]{4}-(0[1-9]|1[0-2])$'),
	correlation_id text not null check (char_length(correlation_id) between 1 and 64),
	poll_address text check (char_length(poll_address) <= 500),
	poll_interval_seconds integer not null check (poll_interval_seconds between 1 and 3600),
	standing text not null check (standing in ('waiting', 'accepted', 'refused')),
	hmrc_answer text not null default '',
	irmark text not null check (char_length(irmark) = 28),
	is_test boolean not null,
	sent_by uuid references auth.users (id) on delete set null,
	sent_at timestamptz not null default now(),
	answered_at timestamptz
);

create unique index if not exists books_cis_return_submissions_one_live_per_month
	on public.books_cis_return_submissions (organisation_id, tax_month)
	where standing in ('waiting', 'accepted');

alter table public.books_cis_return_submissions enable row level security;
drop policy if exists "people with books read them" on public.books_cis_return_submissions;
create policy "people with books read them" on public.books_cis_return_submissions for select
	using (public.can_use_organisation_module(organisation_id, 'books'));

commit;
