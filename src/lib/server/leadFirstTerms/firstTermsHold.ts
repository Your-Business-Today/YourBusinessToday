import { isUuid } from '$lib/data/isUuid';
import { getClient } from '$lib/server/clients/getClient';
import { findOrganisationLinkById } from '$lib/server/onboarding/organisationLinks';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { readSelfDeclaredBusinessOf } from '$lib/server/selfDeclaredBusiness/selfDeclaredBusinessRecord';
import { readFirstTermsLinks } from './readFirstTermsLinks';
import { refusalForCompany, type HeldCompany } from './firstTermsRefusal';
import type { SupabaseClient } from '@supabase/supabase-js';

/** A lead held back by the first terms: its company and the sentence saying why and how to make its link. */
export type FirstTermsHold = { company: HeldCompany; refusal: string };

/**
 * Whether anything of an organisation's own systems may be read or filed: null when nothing holds it back, else the
 * sentence saying why and how to make the lead's link. Every run, filing and file upload that brings a lead's own
 * material in asks this first. It reads as the service, since whoever asks may not see the company or its links.
 */
export async function refusalUntilFirstTermsAccepted(organisationId: string): Promise<string | null> {
	const hold = await firstTermsHoldOf(organisationId);
	return hold?.refusal ?? null;
}

/**
 * The lead an organisation belongs to while the first terms hold it back, or null when nothing does. An organisation
 * a business opened for itself is never held: it accepted the first terms for a business that connects by itself.
 */
export async function firstTermsHoldOf(organisationId: string): Promise<FirstTermsHold | null> {
	if (!isUuid(organisationId)) return null;
	const service = supabaseServiceClient();
	const company = await companyOfOrganisation(service, organisationId);
	if (company === null) return null;
	const selfConnected = await readSelfDeclaredBusinessOf(service, organisationId);
	if (selfConnected !== null) return null;
	const links = await readFirstTermsLinks(service, company.id);
	const refusal = refusalForCompany(company, links);
	if (refusal === null) return null;
	return { company, refusal };
}

async function companyOfOrganisation(service: SupabaseClient, organisationId: string): Promise<HeldCompany | null> {
	const organisation = await findOrganisationLinkById(service, organisationId);
	if (organisation === null || organisation.clientId === null) return null;
	const client = await getClient(service, organisation.clientId);
	if (client === null) return null;
	return { id: client.id, name: client.name, stage: client.stage };
}
