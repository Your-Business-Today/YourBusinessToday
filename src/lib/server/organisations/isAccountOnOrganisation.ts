import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Whether an account is on an organisation, as the person asking may see it: row security shows the
 * members only of the organisations they reach, so an organisation they cannot reach answers false.
 */
export async function isAccountOnOrganisation(
	supabase: SupabaseClient,
	accountId: string,
	organisationId: string
): Promise<boolean> {
	const { count, error } = await supabase
		.from('organisation_members')
		.select('organisation_id', { count: 'exact', head: true })
		.eq('organisation_id', organisationId)
		.eq('account_id', accountId);
	if (error !== null) throw error;
	return (count ?? 0) > 0;
}
