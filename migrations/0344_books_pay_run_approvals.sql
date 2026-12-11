-- 0344: who approved a pay run and when.
--
-- Story: "as the person who pays the bills, I want every bill due and overdue in one list, to approve or hold each and
-- pay them in a run, so that nothing is paid late, twice or without authority". 0343 keeps the runs drawn up; a
-- director approving one marks it approved (a status 0343 already allows), marks each of its bills paid on the run's
-- day and posts each payment in the books. This keeps who approved it and when, on the run itself:
--
--   books_pay_runs.approved_by       the director's account
--   books_pay_runs.approved_by_name  their name as it stood, up to 200 characters
--   books_pay_runs.approved_at       when
--
-- The door (src/lib/server/books/payRuns/approvePayRun.ts) checks the approver is a sitting director.
--
-- Adds only: three new columns on a table added the day before, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.books_pay_runs add column if not exists approved_by uuid references auth.users (id) on delete set null;
alter table public.books_pay_runs add column if not exists approved_by_name text not null default '' check (char_length(approved_by_name) <= 200);
alter table public.books_pay_runs add column if not exists approved_at timestamptz;

commit;

notify pgrst, 'reload schema';
