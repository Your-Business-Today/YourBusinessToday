-- 0328: an issued invoice that has never been emailed can be given a new date, and its history keeps each change.
--
-- Asked for by Jeremy, 5 Dec 2026, approved by James (task a98c52f9): an invoice
-- raised late for work already paid carries the right date without being voided.
-- INV-6 and INV-7, issued on 5 Dec 2026, belong to 30 Nov 2026.
--
-- redate_books_invoice locks the invoice, so nothing can pay, void, send or move
-- it meanwhile, and makes the change only while it still stands as the server read
-- it: issued, on the date and with the issue journal read, with no payment recorded,
-- never emailed (no sending whose email went), and with neither its date nor the
-- new one in a month the books are closed to. It then posts, through
-- post_books_journal_in_step, the reversal of the old issue journal on the old date
-- and the same sale on the new date; moves the issue and due dates by the same
-- number of days; names the new journal as the one that issued it; and keeps the
-- change in books_invoice_date_changes: the dates before and after, who changed it
-- and when, and the two journals. It answers true, or false when the invoice no
-- longer stands as read and nothing was changed. The invoice keeps its number.
--
-- The connector and the invoice page check every value first (redateInvoice.ts);
-- the checks here are the backstop. Read and written by the server only, so row
-- level security is on with no policy and only the server may call the function.
-- A change belongs to its invoice: deleting a void invoice takes its history with
-- it, as it takes its sendings. One new table and one function; no existing table,
-- column or row is touched. Additive and safe to re-run; the code that reads the
-- table stands without it.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_invoice_date_changes (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	invoice_id uuid not null,
	previous_issue_date date not null,
	new_issue_date date not null,
	previous_due_date date not null,
	new_due_date date not null,
	changed_by_account_id uuid references auth.users (id) on delete set null,
	changed_by_name text not null check (char_length(changed_by_name) between 1 and 254),
	changed_at timestamptz not null default now(),
	reversal_journal_id uuid not null,
	reissue_journal_id uuid not null,
	check (new_issue_date <> previous_issue_date),
	check (new_due_date >= new_issue_date),
	foreign key (organisation_id, invoice_id)
		references public.books_invoices (organisation_id, id) on delete cascade
);

create index if not exists books_invoice_date_changes_by_invoice
	on public.books_invoice_date_changes (organisation_id, invoice_id, changed_at);

alter table public.books_invoice_date_changes enable row level security;

create or replace function public.redate_books_invoice(
	target_organisation_id uuid,
	target_invoice_id uuid,
	expected_issue_date date,
	expected_issued_journal_id uuid,
	new_issue_date date,
	new_due_date date,
	reversal_journal jsonb,
	reissue_journal jsonb,
	changed_by_account_id uuid,
	changed_by_name text
)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
declare
	held_invoice public.books_invoices;
	closed_to date;
begin
	select * into held_invoice
	from public.books_invoices
	where organisation_id = target_organisation_id and id = target_invoice_id
	for update;
	if not found
		or held_invoice.status is distinct from 'issued'
		or held_invoice.issue_date is distinct from expected_issue_date
		or held_invoice.issued_journal_id is distinct from expected_issued_journal_id then
		return false;
	end if;
	if (reversal_journal ->> 'reverses_journal_id')::uuid is distinct from held_invoice.issued_journal_id then
		return false;
	end if;
	if exists (
		select 1 from public.books_invoice_payments
		where organisation_id = target_organisation_id and invoice_id = target_invoice_id
	) or exists (
		select 1 from public.books_invoice_sendings
		where organisation_id = target_organisation_id and invoice_id = target_invoice_id and delivery = 'sent'
	) then
		return false;
	end if;

	select max(closed_to_month) into closed_to
	from public.books_month_closes
	where organisation_id = target_organisation_id;
	if closed_to is not null and date_trunc('month', least(expected_issue_date, new_issue_date))::date <= closed_to then
		return false;
	end if;

	perform public.post_books_journal_in_step(target_organisation_id, reversal_journal);
	perform public.post_books_journal_in_step(target_organisation_id, reissue_journal);
	update public.books_invoices
	set issue_date = new_issue_date, due_date = new_due_date, issued_journal_id = (reissue_journal ->> 'id')::uuid
	where organisation_id = target_organisation_id and id = target_invoice_id;
	insert into public.books_invoice_date_changes (
		organisation_id, invoice_id, previous_issue_date, new_issue_date, previous_due_date, new_due_date,
		changed_by_account_id, changed_by_name, reversal_journal_id, reissue_journal_id
	)
	values (
		target_organisation_id, target_invoice_id, held_invoice.issue_date, new_issue_date, held_invoice.due_date, new_due_date,
		changed_by_account_id, changed_by_name, (reversal_journal ->> 'id')::uuid, (reissue_journal ->> 'id')::uuid
	);
	return true;
end;
$$;

revoke all on function public.redate_books_invoice(uuid, uuid, date, uuid, date, date, jsonb, jsonb, uuid, text)
	from public, anon, authenticated;
grant execute on function public.redate_books_invoice(uuid, uuid, date, uuid, date, date, jsonb, jsonb, uuid, text)
	to service_role;

commit;

notify pgrst, 'reload schema';
