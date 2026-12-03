import type { SupabaseClient } from '@supabase/supabase-js';
import { connectionColumns, parseConnectionRecord, type HeldConnection } from './connectionRecord';
import { connectionsTable } from './saveConnections';
import { networkOrganisationsTable } from './keepNetworkOrganisation';

/** Every connection a person is at either end of, newest first. */
export async function getConnectionsOfPerson(supabase: SupabaseClient, personId: string): Promise<HeldConnection[]> {
	return connectionsWhere(supabase, `from_person_id.eq.${personId},to_person_id.eq.${personId}`);
}

/** Every connection the lead's own organisation on the network is at either end of, newest first. */
export async function getConnectionsOfLead(supabase: SupabaseClient, clientId: string): Promise<HeldConnection[]> {
	const { data, error } = await supabase.from(networkOrganisationsTable).select('id').eq('client_id', clientId).maybeSingle();
	if (error) throw error;
	if (data === null) return [];
	const organisationId = data.id as string;
	return connectionsWhere(supabase, `from_network_organisation_id.eq.${organisationId},to_network_organisation_id.eq.${organisationId}`);
}

async function connectionsWhere(supabase: SupabaseClient, eitherEnd: string): Promise<HeldConnection[]> {
	const { data, error } = await supabase
		.from(connectionsTable)
		.select(connectionColumns)
		.or(eitherEnd)
		.order('created_at', { ascending: false });
	if (error) throw error;
	return (data as unknown as Record<string, unknown>[]).map(parseConnectionRecord);
}
