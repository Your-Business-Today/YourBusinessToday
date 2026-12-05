-- 0318: one bank line can pay several invoices at once.
--
-- Story 7d3d466d, 5 Dec 2026: each £1,650 receipt on 29/11/2026 paid a £150 invoice and a £1,500 invoice, and
-- match_bank_line took one invoice only. James: "i want everything done".
--
-- A line matched as invoice_payments posts one journal on the line's day, into the statement's account and off trade
-- debtors, and keeps one books_invoice_payments row for each invoice, every row naming that journal. The amounts are
-- given by the person's Claude and add up to the line's amount to the penny; each is checked against what its invoice
-- still owes under the invoice's lock, as record_books_invoice_payment (0219) checks one, and an invoice it settles is
-- marked paid. Taking the match off reverses the journal once and takes every payment back off its invoice, keeping
-- each in books_invoice_payment_takebacks (0227) as one payment's take-back is kept.
--
-- books_bank_lines.matched_as gains the kind 'invoice_payments'; its check is replaced by one that holds every kind it
-- held before and the new one, so no row breaks it. No function already made is re-made, no row is changed, nothing is
-- dropped but that check. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.books_bank_lines drop constraint if exists books_bank_lines_matched_as_check;
alter table public.books_bank_lines
	add constraint books_bank_lines_matched_as_check
	check (matched_as in ('invoice_payment', 'invoice_payments', 'cost', 'account', 'existing_journal'));

create or replace function public.books_invoice_owed(target_organisation_id uuid, held_invoice public.books_invoices, invoice_total numeric)
returns numeric
language sql
stable
security invoker
set search_path = public
as $$
	select coalesce(
		(
			select sum(line.debit)
			from public.books_journal_lines line
			join public.books_ledger_accounts ledger_account
				on ledger_account.id = line.account_id and ledger_account.organisation_id = line.organisation_id
			where line.organisation_id = target_organisation_id
				and line.journal_id = held_invoice.issued_journal_id
				and ledger_account.code = '1100'
		),
		invoice_total
	) - (
		select coalesce(sum(payment.amount), 0)
		from public.books_invoice_payments payment
		where payment.organisation_id = target_organisation_id and payment.invoice_id = held_invoice.id
	)
$$;

create or replace function public.record_books_invoice_payments(
	target_organisation_id uuid,
	payment_paid_on date,
	payments jsonb,
	payment_journal jsonb
)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
declare
	payment jsonb;
	held_invoice public.books_invoices;
	paid_amount numeric;
	owed numeric;
	paid_in_full uuid[] := '{}';
	payments_total numeric := 0;
	payment_journal_id uuid;
	journal_received numeric;
begin
	if jsonb_typeof(payments) is distinct from 'array' or jsonb_array_length(payments) < 2 then
		raise exception 'Several payments are two or more invoices; % was given.', payments using errcode = '22023';
	end if;
	if (select count(distinct value ->> 'invoice_id') from jsonb_array_elements(payments)) <> jsonb_array_length(payments) then
		raise exception 'Each invoice is paid once in one line; an invoice was named twice.' using errcode = '22023';
	end if;

	for payment in select value from jsonb_array_elements(payments) order by value ->> 'invoice_id' loop
		paid_amount := (payment ->> 'amount')::numeric;
		if paid_amount is null or paid_amount <= 0 or paid_amount <> round(paid_amount, 2) then
			raise exception 'A payment is above nothing, to the penny; % was given.', paid_amount using errcode = '22023';
		end if;
		select * into held_invoice
		from public.books_invoices
		where organisation_id = target_organisation_id and id = (payment ->> 'invoice_id')::uuid
		for update;
		if not found or held_invoice.status is distinct from 'issued' then
			return false;
		end if;
		owed := public.books_invoice_owed(target_organisation_id, held_invoice, (payment ->> 'invoice_total')::numeric);
		if owed is null or paid_amount > owed then
			return false;
		end if;
		if paid_amount = owed then
			paid_in_full := paid_in_full || held_invoice.id;
		end if;
		payments_total := payments_total + paid_amount;
	end loop;

	payment_journal_id := public.post_books_journal_in_step(target_organisation_id, payment_journal);
	select sum(line.debit) into journal_received
	from public.books_journal_lines line
	where line.organisation_id = target_organisation_id and line.journal_id = payment_journal_id;
	if journal_received is distinct from payments_total then
		raise exception 'Journal % posts % but the payments come to %.', payment_journal_id, journal_received, payments_total
			using errcode = '22023';
	end if;

	insert into public.books_invoice_payments (organisation_id, invoice_id, paid_on, amount, journal_id)
	select target_organisation_id, (value ->> 'invoice_id')::uuid, payment_paid_on, (value ->> 'amount')::numeric, payment_journal_id
	from jsonb_array_elements(payments);
	update public.books_invoices
	set status = 'paid'
	where organisation_id = target_organisation_id and id = any (paid_in_full);
	return true;
end;
$$;

create or replace function public.match_books_bank_line_as_invoice_payments(
	target_organisation_id uuid,
	target_bank_line_id uuid,
	payment_paid_on date,
	payments jsonb,
	payment_journal jsonb,
	matched_by uuid
)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
begin
	if not public.is_books_bank_line_unmatched(target_organisation_id, target_bank_line_id) then
		return false;
	end if;
	if not public.record_books_invoice_payments(target_organisation_id, payment_paid_on, payments, payment_journal) then
		return false;
	end if;
	if not public.tie_books_bank_line(
		target_organisation_id, target_bank_line_id, (payment_journal ->> 'id')::uuid, 'invoice_payments', matched_by
	) then
		raise exception 'Bank line % could not be tied to its payments.', target_bank_line_id using errcode = '22023';
	end if;
	return true;
end;
$$;

create or replace function public.take_back_books_invoice_payments(
	target_organisation_id uuid,
	target_payment_journal_id uuid,
	reversal_journal jsonb,
	taken_back_by uuid
)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
declare
	held_payment public.books_invoice_payments;
	held_invoice public.books_invoices;
	payments_total numeric := 0;
	reversal_journal_id uuid;
	reversed_amount numeric;
begin
	if (reversal_journal ->> 'reverses_journal_id')::uuid is distinct from target_payment_journal_id then
		return false;
	end if;
	for held_payment in
		select * from public.books_invoice_payments
		where organisation_id = target_organisation_id and journal_id = target_payment_journal_id
		order by invoice_id
		for update
	loop
		select * into held_invoice
		from public.books_invoices
		where organisation_id = target_organisation_id and id = held_payment.invoice_id
		for update;
		if not found or held_invoice.status not in ('issued', 'paid') then
			return false;
		end if;
		payments_total := payments_total + held_payment.amount;
	end loop;
	if payments_total = 0 then
		return false;
	end if;

	reversal_journal_id := public.post_books_journal_in_step(target_organisation_id, reversal_journal);
	select sum(line.debit) into reversed_amount
	from public.books_journal_lines line
	where line.organisation_id = target_organisation_id and line.journal_id = reversal_journal_id;
	if reversed_amount is distinct from payments_total then
		raise exception 'Journal % reverses % but the payments come to %.', reversal_journal_id, reversed_amount, payments_total
			using errcode = '22023';
	end if;

	insert into public.books_invoice_payment_takebacks (
		organisation_id, invoice_id, payment_id, paid_on, amount, payment_journal_id, reversal_journal_id, taken_back_by_account_id
	)
	select organisation_id, invoice_id, id, paid_on, amount, journal_id, reversal_journal_id, taken_back_by
	from public.books_invoice_payments
	where organisation_id = target_organisation_id and journal_id = target_payment_journal_id;
	update public.books_invoices
	set status = 'issued'
	where organisation_id = target_organisation_id
		and status = 'paid'
		and id in (
			select invoice_id from public.books_invoice_payments
			where organisation_id = target_organisation_id and journal_id = target_payment_journal_id
		);
	delete from public.books_invoice_payments
	where organisation_id = target_organisation_id and journal_id = target_payment_journal_id;
	return true;
end;
$$;

create or replace function public.unmatch_books_bank_line_invoice_payments(
	target_organisation_id uuid,
	target_bank_line_id uuid,
	expected_journal_id uuid,
	reversal_journal jsonb,
	taken_back_by uuid
)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
begin
	if not public.is_books_bank_line_matched_to(target_organisation_id, target_bank_line_id, expected_journal_id, 'invoice_payments') then
		return false;
	end if;
	if not public.take_back_books_invoice_payments(target_organisation_id, expected_journal_id, reversal_journal, taken_back_by) then
		return false;
	end if;
	return public.untie_books_bank_line(target_organisation_id, target_bank_line_id, expected_journal_id, 'invoice_payments');
end;
$$;

revoke all on function public.books_invoice_owed(uuid, public.books_invoices, numeric) from public, anon, authenticated;
grant execute on function public.books_invoice_owed(uuid, public.books_invoices, numeric) to service_role;
revoke all on function public.record_books_invoice_payments(uuid, date, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.record_books_invoice_payments(uuid, date, jsonb, jsonb) to service_role;
revoke all on function public.match_books_bank_line_as_invoice_payments(uuid, uuid, date, jsonb, jsonb, uuid) from public, anon, authenticated;
grant execute on function public.match_books_bank_line_as_invoice_payments(uuid, uuid, date, jsonb, jsonb, uuid) to service_role;
revoke all on function public.take_back_books_invoice_payments(uuid, uuid, jsonb, uuid) from public, anon, authenticated;
grant execute on function public.take_back_books_invoice_payments(uuid, uuid, jsonb, uuid) to service_role;
revoke all on function public.unmatch_books_bank_line_invoice_payments(uuid, uuid, uuid, jsonb, uuid) from public, anon, authenticated;
grant execute on function public.unmatch_books_bank_line_invoice_payments(uuid, uuid, uuid, jsonb, uuid) to service_role;

commit;

notify pgrst, 'reload schema';
