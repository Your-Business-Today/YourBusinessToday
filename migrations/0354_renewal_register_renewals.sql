-- 0354: a row of the renewals register is renewed by a new row that names it,
-- and a row out of date is cleared from the register without being deleted.
--
-- renews_id names the row a renewal replaces; a row is renewed at most once,
-- so two renewals of the same row are refused by the unique index. cleared_at
-- and cleared_by say when and by whom an out-of-date row was cleared from the
-- register: the row is kept, for the record and the organisation's export.
--
-- Adds only: three columns and an index.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

alter table public.renewal_register_entries add column if not exists renews_id uuid references public.renewal_register_entries (id) on delete set null;
alter table public.renewal_register_entries add column if not exists cleared_at timestamptz;
alter table public.renewal_register_entries add column if not exists cleared_by uuid references auth.users (id) on delete set null;

create unique index if not exists renewal_register_entries_renewed_once on public.renewal_register_entries (renews_id) where renews_id is not null;

commit;

notify pgrst, 'reload schema';
