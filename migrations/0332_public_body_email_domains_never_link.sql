-- 0332: an email at a domain every NHS or public body shares never links two picked firms.
--
-- FIX f7e015a1, 7 Dec 2026: Red Lion Road Surgery's swlicb.redlionrd@nhs.net linked Mediventure to Richmond General
-- Practice Alliance (swlicb.richmondgpalliance@nhs.net), and sent Richmond's drafted email back to be written again.
-- nhs.net, nhs.uk and gov.uk, and every part of nhs.uk and gov.uk, are shared by bodies that are not one business,
-- as a mailbox provider's domain is, so prospect_link_pairs now leaves them out beside the providers 0316 lists.
--
-- The view keeps its columns; only that condition is added. No row is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create or replace view public.prospect_link_pairs with (security_invoker = true) as
	with addressed as (
		select picked.company_number, lower(picked.email) as email, split_part(lower(picked.email), '@', 2) as email_domain
		from public.picked_prospects picked
		where picked.email <> ''
	),
	found as (
		select one.company_number, other.company_number as other_company_number, 'same_email' as reason, one.email as detail
		from addressed one
		join addressed other on other.email = one.email and other.company_number <> one.company_number
		union all
		select one.company_number, other.company_number, 'same_email_domain', one.email_domain
		from addressed one
		join addressed other on other.email_domain = one.email_domain and other.email <> one.email
		where one.email_domain <> all (array[
			'gmail.com', 'googlemail.com', 'outlook.com', 'hotmail.com', 'hotmail.co.uk', 'live.com', 'live.co.uk', 'msn.com',
			'yahoo.com', 'yahoo.co.uk', 'ymail.com', 'icloud.com', 'me.com', 'mac.com', 'aol.com', 'aol.co.uk',
			'btinternet.com', 'btconnect.com', 'btopenworld.com', 'sky.com', 'virginmedia.com', 'ntlworld.com',
			'blueyonder.co.uk', 'talktalk.net', 'tiscali.co.uk', 'protonmail.com', 'proton.me', 'gmx.com', 'gmx.co.uk',
			'mail.com', 'zoho.com'
		])
			and one.email_domain not in ('nhs.net', 'nhs.uk', 'gov.uk')
			and one.email_domain not like '%.nhs.uk'
			and one.email_domain not like '%.gov.uk'
		union all
		select one.company_number, other.company_number, 'shared_director', one.name
		from public.picked_firm_directors one
		join public.picked_firm_directors other on other.officer_id = one.officer_id and other.company_number <> one.company_number
		union all
		select decision.company_number, decision.other_company_number, 'linked_by_hand', ''
		from public.prospect_link_decisions decision
		where decision.is_linked
		union all
		select decision.other_company_number, decision.company_number, 'linked_by_hand', ''
		from public.prospect_link_decisions decision
		where decision.is_linked
	)
	select found.company_number, found.other_company_number, found.reason, found.detail
	from found
	where not exists (
		select 1 from public.prospect_link_decisions decision
		where not decision.is_linked
			and decision.company_number = least(found.company_number, found.other_company_number)
			and decision.other_company_number = greatest(found.company_number, found.other_company_number)
	);

commit;

notify pgrst, 'reload schema';
