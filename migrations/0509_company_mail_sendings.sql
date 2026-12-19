-- 0509: invoices, chasers, quotes and signing requests leave from a company's own address, under a daily limit.
--
-- Task "Mail leaves from the address" (c8c8cdb6, step 3 of story 6bde9e8a, 19 Dec 2026). 0504 gave each company a
-- handle and an address, <handle>@mail.yourbusiness.today, and 0508 an Inbox where mail to it arrives. From now on what
-- YBT sends on a company's behalf goes out from that address, with replies to it, so they land in the same Inbox.
--
--   company_mail_sendings   one row for each email that left from a company's own address: what it was, to whom,
--                           its subject and when. Counted for the company's daily limit, which
--                           src/lib/data/companyMail/companySending.ts states once; written by the site after Resend
--                           accepts the email, read by the company's people, and carried in the company data export.
--
-- Additive and safe to re-run: one new table only, nothing existing is changed.

begin;

set local lock_timeout = '10s';

create table if not exists public.company_mail_sendings (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	kind text not null check (kind in ('invoice', 'chaser', 'signing_request')),
	from_address text not null check (char_length(from_address) between 1 and 320),
	sent_to text not null check (char_length(sent_to) between 1 and 320),
	subject text not null default '' check (char_length(subject) <= 998),
	sent_at timestamptz not null default now()
);

create index if not exists company_mail_sendings_by_organisation on public.company_mail_sendings (organisation_id, sent_at desc);

alter table public.company_mail_sendings enable row level security;

drop policy if exists "people read their organisations' sendings" on public.company_mail_sendings;
create policy "people read their organisations' sendings" on public.company_mail_sendings
	for select using (public.can_reach_organisation(organisation_id));

drop policy if exists "people keep their organisations' sendings" on public.company_mail_sendings;
create policy "people keep their organisations' sendings" on public.company_mail_sendings
	for insert with check (public.can_reach_organisation(organisation_id));

commit;

notify pgrst, 'reload schema';
