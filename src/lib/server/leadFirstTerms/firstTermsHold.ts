import { isUuid } from '$lib/data/isUuid';
import { getClient } from '$lib/server/clients/getClient';
import { findOrganisationLinkById } from '$lib/server/onboarding/organisationLinks';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { readFirstTermsLinksOfClient } from './readFirstTermsLinks';
import { refusalForCompany, type HeldCompany } from './firstTermsRefusal';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Whether anything of an organisation's own systems may be read or filed: null when nothing holds it back, else the
 * sentence saying why and how to make the lead's link. Every run, filing and file upload that brings a lead's own
 * material in asks this first. It reads as the service, since whoever asks may not see the company or its links.
 */
export async function refusalUntilFirstTermsAccepted(organisationId: string): Promise<string | null> {
	if (!isUuid(organisationId)) return null;
	const service = supabaseServiceClient();
	const company = await companyOfOrganisation(service, organisationId);
	if (company === null) return null;
	const links = await readFirstTermsLinksOfClient(service, company.id);
	return refusalForCompany(company, links);
}

async function companyOfOrganisation(service: SupabaseClient, organisationId: string): Promise<HeldCompany | null> {
	const organisation = await findOrganisationLinkById(service, organisationId);
	if (organisation === null || organisation.clientId === null) return null;
	const client = await getClient(service, organisation.clientId);
	if (client === null) return null;
	return { id: client.id, name: client.name, stage: client.stage };
}
