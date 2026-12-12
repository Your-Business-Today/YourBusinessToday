-- 0359: an organisation sets up its VAT once, and its invoices charge from it.
--
-- James, 12 Dec 2026: "there should just be a vat section in the organisation setup so
-- invoices can be properly". The VAT number already sits on the organisation (0205); this adds
-- whether the organisation is VAT registered and the rate its lines start at. An organisation
-- not registered charges no VAT, as every organisation does until it says otherwise.
--
-- The rates are the UK's: standard (20%), reduced (5%), zero (0%), or exempt; the list is
-- stated once in src/lib/data/vat/vatRates.ts.
--
-- Additive and safe to re-run.

begin;

set local lock_timeout = '5s';

alter table public.organisations
	add column if not exists is_vat_registered boolean not null default false,
	add column if not exists default_vat_rate text not null default 'standard'
		check (default_vat_rate in ('standard', 'reduced', 'zero', 'exempt'));

commit;

notify pgrst, 'reload schema';
