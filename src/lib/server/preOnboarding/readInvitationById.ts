import type { SupabaseClient } from '@supabase/supabase-js';
import { invitationColumns, invitationsTable, parseInvitationRow } from './preOnboardingRecord';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import type { PreOnboardingInvitation } from '$lib/data/preOnboarding/preOnboardingInvitation';

/** One invitation with its firm's name from the register; null when there is none by that id. */
export async function readInvitationById(supabase: SupabaseClient, invitationId: string): Promise<PreOnboardingInvitation | null> {
	const { data, error } = await supabase.from(invitationsTable).select(invitationColumns).eq('id', invitationId).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	const invitation = parseInvitationRow(data);
	const companies = await readRegisterCompaniesByNumber(supabase, [invitation.companyNumber]);
	const company = companies.get(invitation.companyNumber);
	return { ...invitation, firmName: company?.name ?? '' };
}
