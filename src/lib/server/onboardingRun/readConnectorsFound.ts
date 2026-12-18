import type { OrganisationConnector } from '$lib/data/organisationConnectors';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The connectors recorded for the organisation, by name; none until 0464 has run. */
export async function readConnectorsFound(supabase: SupabaseClient, organisationId: string): Promise<OrganisationConnector[]> {
	const { data, error } = await supabase.from('organisation_connectors').select('name, holds').eq('organisation_id', organisationId).order('name');
	if (error) throw error;
	return (data ?? []) as OrganisationConnector[];
}
