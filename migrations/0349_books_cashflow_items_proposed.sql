-- 0349: a cashflow forecast item can be kept as proposed, shown apart in the weekly grid and left out at will.
--
-- Story: "as a director, I want a weekly cashflow forecast fed from what we are owed, what we owe and what we bill,
-- so that I see a cash gap weeks before it arrives". Beside what the books already hold (unpaid invoices, unpaid
-- bills, billing schedules and the items the directors typed), an item may be only proposed, such as a hire not yet
-- agreed. The grid shows proposed money in a column of its own and counts it only when the person chooses.
--
--   is_proposed  whether the item is only proposed; false for every item kept so far.
--
-- The door (src/lib/server/books/cashflowWeeks/itemPlacings.ts) sets it with the item's group and day. The code that
-- reads it stands without it.
--
-- Adds only: one column on books_cashflow_items, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.books_cashflow_items add column if not exists is_proposed boolean not null default false;

commit;

notify pgrst, 'reload schema';
