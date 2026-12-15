-- 0480: the day a business first sees its AI-first map.
--
-- A lead's contact signs in and sees their brain, their three maps and their
-- quote. The first time any of an organisation's own contacts opens the page
-- with an AI-first map on it, that day is kept, once. It is the day the clock
-- starts for a lead that never signs.
--
--   ai_first_map_first_views   one row per organisation: when, and which account
--
-- Read and written by the server only, so row level security is on with no
-- policy. Additive and safe to run twice.

begin;

create table if not exists public.ai_first_map_first_views (
	organisation_id uuid primary key references public.organisations (id),
	first_seen_at timestamptz not null default now(),
	seen_by uuid references auth.users (id) on delete set null
);

alter table public.ai_first_map_first_views enable row level security;

commit;
