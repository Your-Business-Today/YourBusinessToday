-- 0502: a subcontractor sent to HMRC to verify through its Transaction Engine, with where it stands and HMRC's answer.
--
-- Story ea63d729, chunk 7d52c48a: "Verify a subcontractor with HMRC" (James, 17 Dec 2026: "why cant YBT file VAT and
-- CIS, lets get going on whatever process"). The subcontractor is sent as HMRC's IR-CIS-VERIFY message with its IRmark;
-- the Transaction Engine acknowledges it, and asking again brings HMRC's answer. The status HMRC gives is kept on the
-- register (books_cis_subcontractors, 0450) as if typed in, verified that day.
--
--   books_cis_verifications   one row per sending: the supplier, the kind of business and UTR it was verified as, the
--                             correlation id, where to ask again and how often, waiting, accepted or refused, HMRC's
--                             words, the IRmark sent, and whether it went to HMRC's test service. A supplier has at most
--                             one sending waiting. National Insurance and company numbers are sent, never kept.
--
-- The limits mirror src/lib/data/books/cis/govTalk/ (subcontractorIdentity.ts, cisReturnSubmission.ts). Written by the
-- server only, after the books module check; people with books read them. Adds one table. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_cis_verifications (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	supplier_id uuid not null references public.books_suppliers (id) on delete cascade,
	subcontractor_kind text not null check (subcontractor_kind in ('soletrader', 'partnership', 'trust', 'company')),
	unique_taxpayer_reference text not null check (unique_taxpayer_reference ~ '^[0-9]{10}$'),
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

create index if not exists books_cis_verifications_by_supplier on public.books_cis_verifications (supplier_id, sent_at);
create unique index if not exists books_cis_verifications_one_waiting_per_supplier
	on public.books_cis_verifications (supplier_id)
	where standing = 'waiting';

alter table public.books_cis_verifications enable row level security;
drop policy if exists "people with books read them" on public.books_cis_verifications;
create policy "people with books read them" on public.books_cis_verifications for select
	using (public.can_use_organisation_module(organisation_id, 'books'));

commit;

notify pgrst, 'reload schema';
