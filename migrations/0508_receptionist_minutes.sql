-- 0508: each company's receptionist minutes, bought through its billing schedule and taken by the calls its voice
-- agent answers.
--
-- Story of task efa715eb, under 315c4ff5: "as Your Business Today, I want each company's AI use metered and billed, so
-- that no company's calls cost us money". James, 18 Dec 2026: "a company buys receptionist minutes as a monthly bundle
-- that rolls over. A minutes line on the company's billing schedule says how many minutes each invoice buys. When the
-- schedule raises that invoice, those minutes are added to the company's balance. Unused minutes carry forward and never
-- expire. Staff can also add a one-off top-up, which is invoiced on its own in Books. At zero the team's phones ring,
-- then voicemail, and no overage is ever billed." And, 19 Dec 2026: "there should be an admin way to assign credits and
-- people can buy yeah": staff grant minutes free, and a company's managers buy a top-up themselves.
--
--   books_billing_schedule_lines.buys_receptionist_minutes
--       the line whose quantity is the minutes each invoice of the schedule buys, at its unit price per minute. At most
--       one line of a schedule; every line already kept buys none.
--   receptionist_minute_entries
--       the ledger of one company's minutes: every bundle an invoice bought, every top-up bought, every grant staff gave
--       free with its reason, and every call taken from it.
--       A company's balance is the sum of its entries. An entry that bought minutes names the invoice that bills them, and
--       goes with it if that invoice is ever deleted, so no minute is held that nothing bills. A call is kept once, by the
--       voice agent's own call id, and takes no more than the balance held, so the balance never falls below zero.
--
-- raise_books_billing_schedule_invoice (0224, put back by 0362) is put back as it was, adding the bundle to the billed
-- company's ledger in the same step that raises its invoice, so an invoice is never raised without its minutes or its
-- minutes added twice. replace_books_billing_schedule_lines (0221, put back by 0362) is put back carrying the new
-- column. take_receptionist_call_minutes takes a finished call's minutes, rounded up to whole minutes, holding the
-- company's ledger while it does; receptionist_minutes_left answers the balance a call is checked against.
--
-- Read and written by the server only, after the site's own access checks: row level security is on with no policy.
-- Additive and safe to re-run: one column, one table and its indexes, two functions put back and two new.

begin;

set local lock_timeout = '10s';

alter table public.books_billing_schedule_lines
	add column if not exists buys_receptionist_minutes boolean not null default false;

create unique index if not exists books_billing_schedule_lines_one_minutes_line
	on public.books_billing_schedule_lines (schedule_id) where buys_receptionist_minutes;

create table if not exists public.receptionist_minute_entries (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	kind text not null check (kind in ('bundle', 'top_up', 'granted', 'call')),
	minutes integer not null,
	books_organisation_id uuid,
	invoice_id uuid,
	agent_call_id text check (char_length(agent_call_id) between 1 and 64),
	call_seconds integer check (call_seconds >= 0),
	reason text check (char_length(reason) between 1 and 200),
	recorded_by uuid references auth.users (id) on delete set null,
	recorded_at timestamptz not null default now(),
	foreign key (books_organisation_id, invoice_id)
		references public.books_invoices (organisation_id, id) on delete cascade,
	check (
		(kind in ('bundle', 'top_up') and minutes > 0 and invoice_id is not null and agent_call_id is null)
		or (kind = 'granted' and minutes > 0 and invoice_id is null and agent_call_id is null and reason is not null)
		or (kind = 'call' and minutes <= 0 and invoice_id is null and agent_call_id is not null and call_seconds is not null)
	)
);

create unique index if not exists receptionist_minute_entries_one_per_invoice
	on public.receptionist_minute_entries (invoice_id) where invoice_id is not null;
create unique index if not exists receptionist_minute_entries_one_per_call
	on public.receptionist_minute_entries (agent_call_id) where agent_call_id is not null;
create index if not exists receptionist_minute_entries_by_organisation
	on public.receptionist_minute_entries (organisation_id, recorded_at desc);

alter table public.receptionist_minute_entries enable row level security;

create or replace function public.replace_books_billing_schedule_lines(
	target_organisation_id uuid,
	target_schedule_id uuid,
	new_lines jsonb
)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
begin
	if jsonb_array_length(coalesce(new_lines, '[]'::jsonb)) = 0 then
		raise exception 'A billing schedule holds at least one line.' using errcode = '22023';
	end if;

	perform 1
	from public.books_billing_schedules
	where organisation_id = target_organisation_id and id = target_schedule_id
	for update;
	if not found then
		return false;
	end if;

	delete from public.books_billing_schedule_lines
	where organisation_id = target_organisation_id and schedule_id = target_schedule_id;
	insert into public.books_billing_schedule_lines (
		organisation_id, schedule_id, description, quantity, unit_price, income_account_id, cost_centre_id, position,
		vat_rate, vat_percent, buys_receptionist_minutes
	)
	select
		target_organisation_id,
		target_schedule_id,
		line.description,
		line.quantity,
		line.unit_price,
		line.income_account_id,
		line.cost_centre_id,
		(given.line_number - 1)::integer,
		coalesce(line.vat_rate, 'none'),
		coalesce(line.vat_percent, 0),
		coalesce(line.buys_receptionist_minutes, false)
	from jsonb_array_elements(new_lines) with ordinality as given(line_json, line_number)
	cross join lateral jsonb_to_record(given.line_json) as line(
		description text, quantity numeric, unit_price numeric, income_account_id uuid, cost_centre_id uuid,
		vat_rate text, vat_percent numeric, buys_receptionist_minutes boolean
	);
	update public.books_billing_schedules
	set updated_at = now()
	where organisation_id = target_organisation_id and id = target_schedule_id;
	return true;
end;
$$;

create or replace function public.raise_books_billing_schedule_invoice(
	target_organisation_id uuid,
	target_schedule_id uuid,
	expected_next_invoice_date date,
	expected_frequency text,
	expected_covers text,
	new_invoice jsonb
)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
declare
	held_schedule public.books_billing_schedules;
	numbering_next integer;
	highest_number integer;
	raised_number integer;
	raised_invoice_id uuid := (new_invoice ->> 'id')::uuid;
	billed_company_id uuid;
	bundle_minutes integer;
begin
	select * into held_schedule
	from public.books_billing_schedules
	where organisation_id = target_organisation_id and id = target_schedule_id
	for update;
	if not found
		or held_schedule.next_invoice_date is distinct from expected_next_invoice_date
		or held_schedule.frequency is distinct from expected_frequency
		or held_schedule.covers is distinct from expected_covers
		or held_schedule.is_paused
		or (held_schedule.ends_on is not null and held_schedule.next_invoice_date > held_schedule.ends_on) then
		return false;
	end if;

	select next_invoice_number into numbering_next
	from public.books_settings
	where organisation_id = target_organisation_id
	for update;
	select max(invoice_number) into highest_number
	from public.books_invoices
	where organisation_id = target_organisation_id;
	raised_number := greatest(coalesce(numbering_next, 1), coalesce(highest_number, 0) + 1);

	insert into public.books_invoices (
		id, organisation_id, customer_id, invoice_number, status, issue_date, due_date, reference, notes,
		billing_schedule_id, period_start, period_end
	)
	values (
		raised_invoice_id,
		target_organisation_id,
		held_schedule.customer_id,
		raised_number,
		'draft',
		(new_invoice ->> 'issue_date')::date,
		(new_invoice ->> 'due_date')::date,
		new_invoice ->> 'reference',
		held_schedule.notes,
		target_schedule_id,
		(new_invoice ->> 'period_start')::date,
		(new_invoice ->> 'period_end')::date
	);

	insert into public.books_invoice_lines (
		organisation_id, invoice_id, description, quantity, unit_price, income_account_id, cost_centre_id, position,
		vat_rate, vat_percent
	)
	select
		target_organisation_id, raised_invoice_id, line.description, line.quantity, line.unit_price,
		line.income_account_id, line.cost_centre_id, line.position, line.vat_rate, line.vat_percent
	from public.books_billing_schedule_lines line
	where line.organisation_id = target_organisation_id and line.schedule_id = target_schedule_id;

	select customer.billed_organisation_id into billed_company_id
	from public.books_customers customer
	where customer.organisation_id = target_organisation_id and customer.id = held_schedule.customer_id;
	select floor(coalesce(sum(line.quantity), 0))::integer into bundle_minutes
	from public.books_billing_schedule_lines line
	where line.organisation_id = target_organisation_id and line.schedule_id = target_schedule_id
		and line.buys_receptionist_minutes;
	if billed_company_id is not null and bundle_minutes > 0 then
		insert into public.receptionist_minute_entries (organisation_id, kind, minutes, books_organisation_id, invoice_id)
		values (billed_company_id, 'bundle', bundle_minutes, target_organisation_id, raised_invoice_id);
	end if;

	insert into public.books_settings (organisation_id, next_invoice_number, updated_at)
	values (target_organisation_id, raised_number + 1, now())
	on conflict (organisation_id) do update
	set next_invoice_number = greatest(public.books_settings.next_invoice_number, excluded.next_invoice_number),
		updated_at = now();

	update public.books_billing_schedules
	set next_invoice_date = (next_invoice_date + make_interval(months => case frequency
			when 'monthly' then 1
			when 'quarterly' then 3
			else 12
		end))::date,
		updated_at = now()
	where organisation_id = target_organisation_id and id = target_schedule_id;
	return true;
end;
$$;

create or replace function public.take_receptionist_call_minutes(
	target_organisation_id uuid,
	target_agent_call_id text,
	target_call_seconds integer
)
returns integer
language plpgsql
security invoker
set search_path = public
as $$
declare
	minutes_held integer;
	minutes_taken integer;
	already_taken integer;
begin
	perform pg_advisory_xact_lock(hashtextextended('receptionist_minutes:' || target_organisation_id::text, 0));

	select -minutes into already_taken
	from public.receptionist_minute_entries
	where agent_call_id = target_agent_call_id;
	if found then
		return already_taken;
	end if;

	select coalesce(sum(minutes), 0) into minutes_held
	from public.receptionist_minute_entries
	where organisation_id = target_organisation_id;
	minutes_taken := least(ceil(greatest(target_call_seconds, 0) / 60.0)::integer, greatest(minutes_held, 0));

	insert into public.receptionist_minute_entries (organisation_id, kind, minutes, agent_call_id, call_seconds)
	values (target_organisation_id, 'call', -minutes_taken, target_agent_call_id, greatest(target_call_seconds, 0));
	return minutes_taken;
end;
$$;

create or replace function public.receptionist_minutes_left(target_organisation_id uuid)
returns integer
language sql
stable
security invoker
set search_path = public
as $$
	select coalesce(sum(minutes), 0)::integer
	from public.receptionist_minute_entries
	where organisation_id = target_organisation_id;
$$;

revoke all on function public.replace_books_billing_schedule_lines(uuid, uuid, jsonb) from public, anon, authenticated;
grant execute on function public.replace_books_billing_schedule_lines(uuid, uuid, jsonb) to service_role;
revoke all on function public.take_receptionist_call_minutes(uuid, text, integer) from public, anon, authenticated;
grant execute on function public.take_receptionist_call_minutes(uuid, text, integer) to service_role;
revoke all on function public.receptionist_minutes_left(uuid) from public, anon, authenticated;
grant execute on function public.receptionist_minutes_left(uuid) to service_role;

commit;

notify pgrst, 'reload schema';
