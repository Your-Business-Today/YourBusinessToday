import type { SupabaseClient } from '@supabase/supabase-js';

/** The organisation made for a client on the register, when one has been. */
export async function findOrganisationOfClient(
	service: SupabaseClient,
	clientId: string
): Promise<string | null> {
	const { data, error } = await service
		.from('organisations')
		.select('id')
		.eq('client_id', clientId)
		.maybeSingle();
	if (error) throw error;
	return (data?.id as string) ?? null;
}
