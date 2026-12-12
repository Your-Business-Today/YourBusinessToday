-- 0360: each invoice line and billing schedule line keeps the VAT it is charged.
--
-- James, 12 Dec 2026: "there should just be a vat section in the organisation setup so invoices can be properly".
-- 0359 gave the organisation its VAT setup; this gives every line its rate (standard, reduced, zero, exempt, or none
-- for no VAT at all) and the percentage that rate stood at when the line was written, so an invoice keeps the VAT it
-- was raised with if a rate later changes. Every line already kept carries none, as it always has. The rates are
-- stated once in src/lib/data/vat/lineVatRates.ts.
--
-- The three steps that write lines (replace_books_invoice_lines from 0195, replace_books_billing_schedule_lines from
-- 0221 and raise_books_billing_schedule_invoice from 0224) are put back as they were, carrying the two new columns.
--
-- Additive and safe to re-run.

begin;

set local lock_timeout = '5s';

alter table public.books_invoice_lines
	add column if not exists vat_rate text not null default 'none'
		check (vat_rate in ('standard', 'reduced', 'zero', 'exempt', 'none')),
	add column if not exists vat_percent numeric(5, 2) not null default 0
		check (vat_percent between 0 and 100);

alter table public.books_billing_schedule_lines
	add column if not exists vat_rate text not null default 'none'
		check (vat_rate in ('standard', 'reduced', 'zero', 'exempt', 'none')),
	add column if not exists vat_percent numeric(5, 2) not null default 0
		check (vat_percent between 0 and 100);

create or replace function public.replace_books_invoice_lines(
	target_organisation_id uuid,
	target_invoice_id uuid,
	new_lines jsonb
)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
declare
	held_invoice public.books_invoices;
	malformed_line_count integer;
begin
	if jsonb_array_length(coalesce(new_lines, '[]'::jsonb)) = 0 then
		raise exception 'A draft holds at least one line.' using errcode = '22023';
	end if;
	select count(*) filter (where
		line.id is null
		or line.quantity <> round(line.quantity, 2)
		or line.unit_price <> round(line.unit_price, 2)
	) into malformed_line_count
	from jsonb_to_recordset(new_lines) as line(id uuid, quantity numeric, unit_price numeric);
	if malformed_line_count > 0 then
		raise exception 'Every new line is given its id, and its quantity and unit price to two decimal places.' using errcode = '22023';
	end if;

	select * into held_invoice
	from public.books_invoices
	where organisation_id = target_organisation_id and id = target_invoice_id
	for update;
	if not found or held_invoice.status is distinct from 'draft' then
		return false;
	end if;

	delete from public.books_invoice_lines
	where organisation_id = target_organisation_id and invoice_id = target_invoice_id;
	insert into public.books_invoice_lines (
		id, organisation_id, invoice_id, description, quantity, unit_price, income_account_id, cost_centre_id, position,
		vat_rate, vat_percent
	)
	select
		line.id,
		target_organisation_id,
		target_invoice_id,
		line.description,
		line.quantity,
		line.unit_price,
		line.income_account_id,
		line.cost_centre_id,
		(given.line_number - 1)::integer,
		coalesce(line.vat_rate, 'none'),
		coalesce(line.vat_percent, 0)
	from jsonb_array_elements(new_lines) with ordinality as given(line_json, line_number)
	cross join lateral jsonb_to_record(given.line_json) as line(
		id uuid, description text, quantity numeric, unit_price numeric, income_account_id uuid, cost_centre_id uuid,
		vat_rate text, vat_percent numeric
	);
	return true;
end;
$$;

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
		vat_rate, vat_percent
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
		coalesce(line.vat_percent, 0)
	from jsonb_array_elements(new_lines) with ordinality as given(line_json, line_number)
	cross join lateral jsonb_to_record(given.line_json) as line(
		description text, quantity numeric, unit_price numeric, income_account_id uuid, cost_centre_id uuid,
		vat_rate text, vat_percent numeric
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

commit;

notify pgrst, 'reload schema';
