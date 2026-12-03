-- 0313: a shared cost whose monthly usage readings are read from Azure, and the Azure tags and resource groups each client's share is kept by.
--
-- Asked for by James, 18 Nov 2026 (story 588, task 5f3980ac): each client's Azure
-- running cost each month kept against that client in YBT's books, so he can see
-- what each company's systems cost and price its fee. Microsoft bills one invoice
-- for every subscription; its lines are kept in one cost centre, shared by usage
-- (0295), and this lets the site read each month's usage of that shared cost from
-- Azure Cost Management itself rather than have it typed in.
--
-- books_cost_shares.usage_read_from 'azure' marks the one shared cost in an
-- organisation's books whose readings are read from Azure. Each row of
-- books_azure_cost_sources says where one client's cost is found in Azure and the
-- cost centre it is kept in: a value of the `client` tag, a resource group with no
-- tag, or the cost nothing names ('untagged', with an empty value), so no part of
-- the bill is dropped. Values are kept in lower case, as Azure compares them.
--
-- The connector checks every value first (azureCostSourceRules.ts states the same
-- limits); the checks here are the backstop. A cost centre deleted takes its
-- sources with it. Read and written by the server only, so row level security is
-- on with no policy. One new column, one index and one new table; no existing row
-- is changed. Additive and safe to re-run; the code that reads them stands without them.

begin;

set local lock_timeout = '10s';

alter table public.books_cost_shares
	add column if not exists usage_read_from text check (usage_read_from in ('azure'));

create unique index if not exists books_cost_shares_one_read_from_each_place
	on public.books_cost_shares (organisation_id, usage_read_from)
	where usage_read_from is not null;

create table if not exists public.books_azure_cost_sources (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	match_kind text not null check (match_kind in ('tag', 'resource_group', 'untagged')),
	match_value text not null check (char_length(match_value) <= 256 and match_value = lower(match_value)),
	cost_centre_id uuid not null,
	created_at timestamptz not null default now(),
	updated_at timestamptz not null default now(),
	check ((match_kind = 'untagged') = (match_value = '')),
	unique (organisation_id, match_kind, match_value),
	foreign key (organisation_id, cost_centre_id) references public.books_cost_centres (organisation_id, id) on delete cascade
);

alter table public.books_azure_cost_sources enable row level security;

commit;

notify pgrst, 'reload schema';
