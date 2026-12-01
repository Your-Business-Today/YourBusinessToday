import type { SupabaseClient } from '@supabase/supabase-js';

export async function setProspectApprover(
	supabase: SupabaseClient,
	organisationId: string,
	accountId: string,
	approvesProspects: boolean
): Promise<void> {
	const { error } = await supabase
		.from('organisation_members')
		.update({ approves_prospects: approvesProspects })
		.eq('organisation_id', organisationId)
		.eq('account_id', accountId);
	if (error) throw error;
}
