-- 0363: a quote's lines can be priced, carry VAT and repeat each quarter or year, and a company's own people keep
-- the quotes for the companies on its register.
--
-- The quote stays the one filed by 0261. A line gains the quantity, unit price and discount its fee is worked out
-- from (fee_amount keeps the fee before VAT, so a line filed before still reads as it did), the income account and
-- cost centre an invoice raised from it posts to, and the VAT it is charged at, as an invoice line carries it (0362).
-- Its fee basis may now also be quarterly or yearly. The limits mirror src/lib/data/leadQuoteRules.ts.
--
-- Until now only YBT staff kept quotes and read the register. A member of the organisation keeping a company, with
-- Sales switched on, now reads that company and keeps its quotes: can_quote_for_client says whether they may.
--
-- Adds only: new columns with defaults, a wider check, policies and a function. No row is updated or removed, and
-- the lock timeout gives up in seconds rather than queue the live site (0254). Safe to run twice.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

alter table public.lead_quote_lines
	add column if not exists quantity numeric(10, 2) check (quantity is null or (quantity > 0 and quantity <= 99999999.99)),
	add column if not exists unit_price numeric(12, 2) check (unit_price is null or (unit_price >= 0 and unit_price <= 9999999999.99)),
	add column if not exists discount_percent numeric(5, 2) not null default 0 check (discount_percent between 0 and 100),
	add column if not exists income_account_id uuid references public.books_ledger_accounts (id) on delete set null,
	add column if not exists cost_centre_id uuid references public.books_cost_centres (id) on delete set null,
	add column if not exists vat_rate text not null default 'none' check (vat_rate in ('standard', 'reduced', 'zero', 'exempt', 'none')),
	add column if not exists vat_percent numeric(5, 2) not null default 0 check (vat_percent between 0 and 100);

alter table public.lead_quote_lines drop constraint if exists lead_quote_lines_fee_basis_check;
alter table public.lead_quote_lines add constraint lead_quote_lines_fee_basis_check
	check (fee_basis in ('fixed', 'monthly', 'quarterly', 'yearly', 'daily'));

create or replace function public.can_quote_for_client(target_client uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
	select coalesce((
		select public.can_use_organisation_module(client.kept_by_organisation_id, 'sales')
		from public.clients client
		where client.id = target_client
	), false);
$$;

drop policy if exists "members read the companies on their register" on public.clients;
create policy "members read the companies on their register" on public.clients
	for select using (public.can_use_organisation_module(kept_by_organisation_id, 'sales'));

drop policy if exists "members keep the quotes of their register" on public.lead_quotes;
create policy "members keep the quotes of their register" on public.lead_quotes
	for all using (public.can_quote_for_client(client_id)) with check (public.can_quote_for_client(client_id));

drop policy if exists "members keep the quote lines of their register" on public.lead_quote_lines;
create policy "members keep the quote lines of their register" on public.lead_quote_lines
	for all using (exists (select 1 from public.lead_quotes quote where quote.id = quote_id and public.can_quote_for_client(quote.client_id)))
	with check (exists (select 1 from public.lead_quotes quote where quote.id = quote_id and public.can_quote_for_client(quote.client_id)));

create or replace function public.file_lead_quote(target_client uuid, filer uuid, quote jsonb)
returns integer
language plpgsql
security definer
set search_path to 'public'
as $$
declare
	new_quote_id uuid;
	new_version integer;
begin
	perform pg_advisory_xact_lock(hashtext('lead_quote:' || target_client::text));

	select coalesce(max(version), 0) + 1 into new_version
	from public.lead_quotes
	where client_id = target_client;

	insert into public.lead_quotes (client_id, version, title, introduction, terms, prepared_on, valid_until, filed_by_account_id)
	values (
		target_client, new_version, quote ->> 'title', coalesce(quote ->> 'introduction', ''),
		coalesce(quote ->> 'terms', ''), (quote ->> 'preparedOn')::date, (quote ->> 'validUntil')::date, filer
	)
	returning id into new_quote_id;

	insert into public.lead_quote_lines (
		quote_id, position, name, delivers, timing, fee_basis, fee_amount, fee_note,
		quantity, unit_price, discount_percent, income_account_id, cost_centre_id, vat_rate, vat_percent
	)
	select new_quote_id, line_position, line ->> 'name', coalesce(line ->> 'delivers', ''), coalesce(line ->> 'timing', ''),
		line ->> 'feeBasis', (line ->> 'feeAmount')::numeric, coalesce(line ->> 'feeNote', ''),
		(line -> 'price' ->> 'quantity')::numeric, (line -> 'price' ->> 'unitPrice')::numeric,
		coalesce((line -> 'price' ->> 'discountPercent')::numeric, 0),
		(line -> 'price' ->> 'incomeAccountId')::uuid, (line -> 'price' ->> 'costCentreId')::uuid,
		coalesce(line ->> 'vatRate', 'none'), coalesce((line ->> 'vatPercent')::numeric, 0)
	from jsonb_array_elements(coalesce(quote -> 'lines', '[]'::jsonb)) with ordinality as line_entry(line, line_position);

	return new_version;
end;
$$;

revoke execute on function public.file_lead_quote(uuid, uuid, jsonb) from public, anon, authenticated;

commit;

notify pgrst, 'reload schema';
