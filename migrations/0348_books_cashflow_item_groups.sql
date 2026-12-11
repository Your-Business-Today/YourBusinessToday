-- 0348: a cashflow forecast item gains its group and the day of the month it comes round.
--
-- Story: "as a director, I want a weekly cashflow forecast fed from what we are owed, what we owe and what we bill,
-- so that I see a cash gap weeks before it arrives". The Cashflow tab gains thirteen weeks beside its twelve months,
-- grouped as receipts, suppliers, subcontractors, labour, staff and overheads. A week needs to know which of them an
-- item belongs to, and on which day of its month it lands:
--
--   cashflow_group  receipts, suppliers, subcontractors, labour, staff or overheads; empty until it is placed, when
--                   money in counts as receipts and money out as overheads.
--   day_of_month    1 to 28, so every month has it; the first until it is placed.
--
-- The door (src/lib/server/books/cashflowWeeks/) checks both; the list and limits mirror
-- src/lib/data/books/cashflow/weeks/cashflowGroups.ts. The code that reads them stands without them.
--
-- Adds only: two columns on books_cashflow_items, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.books_cashflow_items add column if not exists cashflow_group text
	check (cashflow_group in ('receipts', 'suppliers', 'subcontractors', 'labour', 'staff', 'overheads'));

alter table public.books_cashflow_items add column if not exists day_of_month smallint not null default 1
	check (day_of_month between 1 and 28);

commit;

notify pgrst, 'reload schema';
