import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { invitationColumns, invitationsTable, parseInvitationRow } from './preOnboardingRecord';
import type { PreOnboardingInvitation } from '$lib/data/preOnboarding/preOnboardingInvitation';

/** The replies the lead has sent to our approaches, with the answers and the meeting each brought, the latest first. */
export async function getPreOnboardingForClient(supabase: SupabaseClient, clientId: string): Promise<PreOnboardingInvitation[]> {
	const { data, error } = await supabase.from(invitationsTable).select(invitationColumns).eq('client_id', clientId).order('replied_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return data.map(parseInvitationRow);
}
