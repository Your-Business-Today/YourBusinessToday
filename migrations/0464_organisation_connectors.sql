-- 0464: the connectors a person's Claude found for an organisation, with what each holds.
--
-- The onboarding run asks a person's Claude to list the connectors switched on
-- in the chat and say what each holds of the business: Xero holds the invoices,
-- SharePoint the job files. That list is kept here, one row for a connector of
-- an organisation by its name, so the next run asks only for what is missing
-- and the organisation's page shows where the business keeps what it does.
-- It holds names and a sentence each, never an address, a key or a sign-in.
--
-- Read and written by the server only, as the workflow map is (0210), so row
-- level security is on with no policy. Additive and safe to re-run: one new
-- table, and no row of any other table is changed.

begin;

create table if not exists public.organisation_connectors (
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	name text not null check (char_length(name) between 1 and 120),
	holds text not null check (char_length(holds) between 1 and 500),
	recorded_by uuid references auth.users (id) on delete set null,
	recorded_at timestamptz not null default now(),
	primary key (organisation_id, name)
);

alter table public.organisation_connectors enable row level security;

commit;
