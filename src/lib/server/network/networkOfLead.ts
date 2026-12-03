import type { SupabaseClient } from '@supabase/supabase-js';
import { getCaptures } from '$lib/server/captures/getCaptures';
import { getConnectionsOfLead } from './getConnections';

/** The screenshots kept on a lead and who its organisation is connected to, as the lead page shows them. */
export async function networkOfLead(supabase: SupabaseClient, clientId: string) {
	const [captures, connections] = await Promise.all([
		getCaptures(supabase, { column: 'client_id', id: clientId }),
		getConnectionsOfLead(supabase, clientId)
	]);
	return { captures, connections };
}
