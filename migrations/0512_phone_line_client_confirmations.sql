-- 0512: a line can confirm a call-out to the caller by text once Ellie has taken it, so they know the call was taken
-- and need not ring again (task 167bd076). Each line says how: off, which every line is until its company chooses, or
-- text. WhatsApp is allowed by the column so it can be switched on later without another change here; the service
-- refuses it until it is built. Each confirmation is kept against the call, so a report sent twice texts the caller
-- once. Only the call's id is kept, never the caller's number or what was said.
--
-- Adds only: one column with a default every line already held takes, and one new table. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.phone_lines add column if not exists client_confirmation text not null default 'off';

alter table public.phone_lines drop constraint if exists phone_lines_client_confirmation_check;
alter table public.phone_lines add constraint phone_lines_client_confirmation_check
	check (client_confirmation in ('off', 'text', 'whatsapp'));

create table if not exists public.phone_line_client_confirmations (
	id uuid primary key default gen_random_uuid(),
	phone_line_id uuid not null references public.phone_lines (id) on delete cascade,
	agent_call_id text not null unique check (char_length(agent_call_id) between 1 and 64),
	channel text not null check (channel in ('text', 'whatsapp')),
	is_sent boolean not null default false,
	confirmed_at timestamptz not null default now()
);

create index if not exists phone_line_client_confirmations_by_line on public.phone_line_client_confirmations (phone_line_id, confirmed_at desc);

alter table public.phone_line_client_confirmations enable row level security;

drop policy if exists "people on the line's company read its confirmations" on public.phone_line_client_confirmations;
create policy "people on the line's company read its confirmations" on public.phone_line_client_confirmations for select using (
	exists (
		select 1 from public.phone_lines
		where phone_lines.id = phone_line_client_confirmations.phone_line_id
			and public.is_organisation_member(phone_lines.organisation_id)
	)
);

commit;

notify pgrst, 'reload schema';
