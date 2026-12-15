-- 0465: what each company pays for the services YBT and the Jewel portals run on, read from the companies' bills.
--
-- Story: "as a director of YBT or a Jewel company, I want each service's monthly cost and payer read from the companies'
-- Xero bills into the services register, so that the register shows what each company pays without anyone typing it,
-- and a cost paid by the wrong company is flagged" (Jeremy, 14 Dec 2026).
--
--   books_service_costs   one row for each bill from a service's supplier that another company paid: Jewel Property
--                         Serve's and Jewel PFP's read by a Claude through each portal's own live Xero connection, and
--                         Jewel Enterprises' and Jewel Bespoke Build's typed in by hand. YBT's own costs are not kept
--                         here: they are read from its books whenever the register is read.
--   books_service_payers  which company should pay for each service, the latest choice standing.
--
-- organisation_id is the organisation whose services register it is (Your Business Today); payer_organisation_id is
-- the company that paid or should pay. The door (src/lib/server/books/serviceCosts/) checks every value; the services,
-- sources and limits mirror src/lib/data/books/serviceCosts/serviceCostRules.ts. People with the books keep both tables.
--
-- Adds only: two new tables, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_service_costs (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	service_key text not null check (service_key in ('azure', 'anthropic', 'twilio', 'vapi', 'elevenlabs', 'github', 'supabase', 'vercel', 'resend', 'google', 'teamviewer', 'hiscox')),
	payer_organisation_id uuid not null references public.organisations (id) on delete restrict,
	billed_on date not null,
	amount numeric(12, 2) not null check (amount > 0),
	source text not null check (source in ('jewel_property_serve_xero', 'jewel_pfp_xero', 'typed')),
	bill_reference text not null default '' check (char_length(bill_reference) <= 100),
	recorded_by uuid references auth.users (id) on delete set null,
	recorded_at timestamptz not null default now(),
	unique (organisation_id, service_key, payer_organisation_id, billed_on, bill_reference)
);

create index if not exists books_service_costs_by_month on public.books_service_costs (organisation_id, billed_on);

alter table public.books_service_costs enable row level security;
drop policy if exists "people with books keep them" on public.books_service_costs;
create policy "people with books keep them" on public.books_service_costs for all
	using (public.can_use_organisation_module(organisation_id, 'books'))
	with check (public.can_use_organisation_module(organisation_id, 'books'));

create table if not exists public.books_service_payers (
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	service_key text not null check (service_key in ('azure', 'anthropic', 'twilio', 'vapi', 'elevenlabs', 'github', 'supabase', 'vercel', 'resend', 'google', 'teamviewer', 'hiscox')),
	payer_organisation_id uuid not null references public.organisations (id) on delete restrict,
	set_by uuid references auth.users (id) on delete set null,
	set_at timestamptz not null default now(),
	primary key (organisation_id, service_key)
);

alter table public.books_service_payers enable row level security;
drop policy if exists "people with books keep them" on public.books_service_payers;
create policy "people with books keep them" on public.books_service_payers for all
	using (public.can_use_organisation_module(organisation_id, 'books'))
	with check (public.can_use_organisation_module(organisation_id, 'books'));

commit;

notify pgrst, 'reload schema';
