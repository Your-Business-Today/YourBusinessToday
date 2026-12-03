import type { SupabaseClient } from '@supabase/supabase-js';
import type { OrganisationNamed } from '$lib/data/validatePositions';

export const networkOrganisationsTable = 'network_organisations';

/**
 * The organisation's id on the network, kept once: the one already matched to the same lead or
 * Companies House company, else one of the same name matched to neither, else a new one.
 */
export async function keepNetworkOrganisation(
	supabase: SupabaseClient,
	organisation: OrganisationNamed,
	captureId: string
): Promise<string> {
	const keptId = await findKeptOrganisation(supabase, organisation);
	if (keptId !== null) return keptId;
	const { data, error } = await supabase
		.from(networkOrganisationsTable)
		.insert({
			name: organisation.name,
			kind: organisation.kind,
			client_id: organisation.clientId,
			company_number: organisation.companyNumber,
			capture_id: captureId
		})
		.select('id')
		.single();
	if (error) throw error;
	return data.id as string;
}

async function findKeptOrganisation(supabase: SupabaseClient, organisation: OrganisationNamed): Promise<string | null> {
	if (organisation.clientId !== null) return findOneWhere(supabase, 'client_id', organisation.clientId);
	if (organisation.companyNumber !== null) return findOneWhere(supabase, 'company_number', organisation.companyNumber);
	const { data, error } = await supabase
		.from(networkOrganisationsTable)
		.select('id')
		.ilike('name', escapedForLike(organisation.name))
		.is('client_id', null)
		.is('company_number', null)
		.limit(1);
	if (error) throw error;
	return (data[0]?.id as string | undefined) ?? null;
}

async function findOneWhere(supabase: SupabaseClient, column: string, value: string): Promise<string | null> {
	const { data, error } = await supabase.from(networkOrganisationsTable).select('id').eq(column, value).maybeSingle();
	if (error) throw error;
	return (data?.id as string | undefined) ?? null;
}

function escapedForLike(name: string): string {
	return name.replace(/[\\%_]/g, (character) => `\\${character}`);
}
