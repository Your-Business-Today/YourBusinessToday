import { error } from '@sveltejs/kit';
import { companyFieldName } from '$lib/data/companyFilter';
import { getOrganisation } from '$lib/server/organisations/getOrganisation';
import { isUuid } from '$lib/data/isUuid';
import type { NamedCompany } from './companyScope';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

const notFoundStatus = 404;

export const unreachableCompanyMessage = 'Organisation not found';

/**
 * The company a page's address names, or null when it names none. Row level security hides an organisation
 * from anyone not on it, so one they cannot reach is refused as the organisation's own pages refuse it.
 */
export async function readCompanyInAddress(supabase: SupabaseClient, address: URL): Promise<NamedCompany | null> {
	const organisationId = address.searchParams.get(companyFieldName);
	if (organisationId === null) return null;
	const organisation = await findReachableOrganisation(supabase, organisationId);
	if (organisation === null) error(notFoundStatus, unreachableCompanyMessage);
	const { id, name } = organisation;
	return { id, name };
}

async function findReachableOrganisation(supabase: SupabaseClient, organisationId: string): Promise<Organisation | null> {
	if (!isUuid(organisationId)) return null;
	return getOrganisation(supabase, organisationId);
}
