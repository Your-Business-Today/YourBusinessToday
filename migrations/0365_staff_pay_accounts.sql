-- 0365: approved staff pay posts its journal into the organisation's books, to the ledger accounts a director chose.
--
-- Story: "as a director, I want each staff pay run kept in YBT with its payslips and its journal, so that pay is in
-- the accounts and the cashflow without retyping" (James, 8 Dec 2026). Chunk 6: pay in the accounts.
-- YBT keeps the pay run; it files nothing with HMRC.
--
--   staff_pay_accounts           the ledger accounts staff pay posts to: gross wages, employer NI and employer pension
--                                as costs; net pay, HMRC, pension and other deductions as what is owed. A choice is
--                                never changed: a new choice is a new row, and the latest is in force.
--   staff_pay_postings           the journal one approved filing posted; a filing is posted once.
--   staff_pay_posting_reversals  the journal that reversed a posting when a correction was approved and posted in its
--                                place; a posting is reversed once.
--
-- Read by the organisation's sitting directors alone (can_read_staff_pay, 0362). No policy lets the app write: the site
-- and the connector write through the service role after their own check. Rows are never updated or deleted.
--
-- Adds only: three new tables and their read policies. Safe to re-run.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

create table if not exists public.staff_pay_accounts (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	wages_account_id uuid not null references public.books_ledger_accounts (id) on delete restrict,
	employer_ni_account_id uuid not null references public.books_ledger_accounts (id) on delete restrict,
	employer_pension_account_id uuid not null references public.books_ledger_accounts (id) on delete restrict,
	net_pay_account_id uuid not null references public.books_ledger_accounts (id) on delete restrict,
	hmrc_account_id uuid not null references public.books_ledger_accounts (id) on delete restrict,
	pension_owed_account_id uuid not null references public.books_ledger_accounts (id) on delete restrict,
	other_deductions_account_id uuid not null references public.books_ledger_accounts (id) on delete restrict,
	chosen_by uuid references auth.users (id) on delete set null,
	chosen_at timestamptz not null default now()
);

create table if not exists public.staff_pay_postings (
	id uuid primary key default gen_random_uuid(),
	pay_period_id uuid not null references public.staff_pay_periods (id) on delete restrict,
	version_id uuid not null unique references public.staff_pay_figure_versions (id) on delete restrict,
	journal_id uuid not null references public.books_journals (id) on delete restrict,
	posted_by uuid references auth.users (id) on delete set null,
	posted_at timestamptz not null default now()
);

create table if not exists public.staff_pay_posting_reversals (
	id uuid primary key default gen_random_uuid(),
	posting_id uuid not null unique references public.staff_pay_postings (id) on delete restrict,
	journal_id uuid not null references public.books_journals (id) on delete restrict,
	reversed_at timestamptz not null default now()
);

create index if not exists staff_pay_accounts_by_organisation on public.staff_pay_accounts (organisation_id, chosen_at desc);
create index if not exists staff_pay_postings_by_period on public.staff_pay_postings (pay_period_id);

alter table public.staff_pay_accounts enable row level security;
alter table public.staff_pay_postings enable row level security;
alter table public.staff_pay_posting_reversals enable row level security;

drop policy if exists "directors read the pay accounts" on public.staff_pay_accounts;
create policy "directors read the pay accounts" on public.staff_pay_accounts
	for select using (public.can_read_staff_pay(organisation_id));

drop policy if exists "directors read the pay postings" on public.staff_pay_postings;
create policy "directors read the pay postings" on public.staff_pay_postings
	for select using (
		exists (
			select 1 from public.staff_pay_periods period
			where period.id = staff_pay_postings.pay_period_id and public.can_read_staff_pay(period.organisation_id)
		)
	);

drop policy if exists "directors read the pay reversals" on public.staff_pay_posting_reversals;
create policy "directors read the pay reversals" on public.staff_pay_posting_reversals
	for select using (
		exists (
			select 1 from public.staff_pay_postings posting
			join public.staff_pay_periods period on period.id = posting.pay_period_id
			where posting.id = staff_pay_posting_reversals.posting_id and public.can_read_staff_pay(period.organisation_id)
		)
	);

commit;

notify pgrst, 'reload schema';
