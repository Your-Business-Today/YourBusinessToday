-- 0367: an accepted quote raises its draft invoice and its billing schedules, once.
--
-- James, 12 Dec 2026: an accepted quote becomes the invoice without retyping. Its one-off lines are drafted as an
-- invoice and its monthly, quarterly and yearly lines set up as billing schedules (0221), to the Books customer that
-- stands for the company on the register, which is added when there is none.
--
--   lead_quote_invoicings          one row for each accepted version, claimed before anything is raised, so a
--                                  version raises its billing once: the organisation, the customer billed, the
--                                  invoice drafted, who raised it and when.
--   lead_quote_billing_schedules   each billing schedule the version set up.
--
-- Members who use Sales or Books on the organisation read them; only the site's server writes them.
--
-- Additive and safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.lead_quote_invoicings (
	id uuid primary key default gen_random_uuid(),
	lead_quote_id uuid not null unique references public.lead_quotes (id) on delete cascade,
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	customer_id uuid references public.books_customers (id) on delete set null,
	invoice_id uuid references public.books_invoices (id) on delete set null,
	raised_by uuid references auth.users (id) on delete set null,
	raised_at timestamptz not null default now()
);

create index if not exists lead_quote_invoicings_by_invoice
	on public.lead_quote_invoicings (invoice_id) where invoice_id is not null;

create table if not exists public.lead_quote_billing_schedules (
	invoicing_id uuid not null references public.lead_quote_invoicings (id) on delete cascade,
	billing_schedule_id uuid not null unique references public.books_billing_schedules (id) on delete cascade,
	primary key (invoicing_id, billing_schedule_id)
);

alter table public.lead_quote_invoicings enable row level security;
alter table public.lead_quote_billing_schedules enable row level security;

drop policy if exists "members read what their quotes raised" on public.lead_quote_invoicings;
create policy "members read what their quotes raised" on public.lead_quote_invoicings
	for select using (
		public.can_use_organisation_module(organisation_id, 'sales')
		or public.can_use_organisation_module(organisation_id, 'books')
	);

drop policy if exists "members read the schedules their quotes set up" on public.lead_quote_billing_schedules;
create policy "members read the schedules their quotes set up" on public.lead_quote_billing_schedules
	for select using (
		exists (
			select 1 from public.lead_quote_invoicings invoicing
			where invoicing.id = lead_quote_billing_schedules.invoicing_id
				and (
					public.can_use_organisation_module(invoicing.organisation_id, 'sales')
					or public.can_use_organisation_module(invoicing.organisation_id, 'books')
				)
		)
	);

commit;

notify pgrst, 'reload schema';
