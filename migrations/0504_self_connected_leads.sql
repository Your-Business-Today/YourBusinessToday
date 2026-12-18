-- 0504: a business that connected by itself can land on the Leads register as such.
--
-- Task "Staff see who connected by themselves" (bf7bf295, story F2, 18 Dec 2026): "Done when staff link a
-- self-declared business to its lead, and its brain is then the lead's." Staff either link the business to a lead
-- already on the register, or add it as a new lead; a lead added that way is marked as connected by itself, so the
-- register's lead sources gain 'self_connected'. The clients check also gains 'network', which people already allow.
--
-- Additive and safe to re-run: each check is dropped and added again with every value it allowed before, and more.

begin;

set local lock_timeout = '10s';

alter table public.clients drop constraint if exists clients_lead_source_check;
alter table public.clients add constraint clients_lead_source_check
	check (lead_source in ('staff', 'website', 'research', 'companies_house', 'sighting', 'food_hygiene', 'places_dataset', 'sign_up', 'network', 'self_connected'));

alter table public.people drop constraint if exists people_lead_source_check;
alter table public.people add constraint people_lead_source_check
	check (lead_source in ('staff', 'website', 'research', 'companies_house', 'sighting', 'food_hygiene', 'places_dataset', 'sign_up', 'network', 'self_connected'));

commit;

notify pgrst, 'reload schema';
