import { getContactsForAccount } from '$lib/server/clients/getContactsForClient';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Whether an account is a portal contact of an organisation: a contact of the client the organisation was made
 * for. Read with the service key, since nobody on the organisation may read its client's contacts.
 */
export async function isPortalContactOf(service: SupabaseClient, accountId: string, organisationId: string): Promise<boolean> {
	const contacts = await getContactsForAccount(service, accountId);
	const clientIds = contacts.map((contact) => contact.clientId);
	if (clientIds.length === 0) return false;
	const { count, error } = await service
		.from('organisations')
		.select('id', { count: 'exact', head: true })
		.eq('id', organisationId)
		.in('client_id', clientIds);
	if (error !== null) throw error;
	return (count ?? 0) > 0;
}
