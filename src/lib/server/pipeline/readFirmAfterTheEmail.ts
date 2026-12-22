import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { invitationColumns, invitationsTable, parseInvitationRow } from '$lib/server/preOnboarding/preOnboardingRecord';
import type { FirmAfterTheEmail } from '$lib/data/pipeline/firmHistory';

export type AfterTheEmail = Omit<FirmAfterTheEmail, 'approach' | 'followUps'>;

/** The latest reply from the firm or a firm it is linked with, with what followed it, and why the firm is off the list when it is. */
export async function readFirmAfterTheEmail(supabase: SupabaseClient, companyNumber: string, linkedNumbers: string[]): Promise<AfterTheEmail> {
	const [reply, suppression] = await Promise.all([readLatestReply(supabase, [companyNumber, ...linkedNumbers]), readSuppression(supabase, companyNumber)]);
	return { ...reply, suppression };
}

async function readLatestReply(supabase: SupabaseClient, companyNumbers: string[]): Promise<Omit<AfterTheEmail, 'suppression'>> {
	const query = supabase.from(invitationsTable).select(`${invitationColumns}, meeting_invite_sent_at`).in('company_number', companyNumbers);
	const { data, error } = await query.order('replied_at', { ascending: false }).limit(1).maybeSingle();
	if (error) throw error;
	if (data === null) return { invitation: null, inviteSentAt: null };
	return { invitation: parseInvitationRow(data), inviteSentAt: (data.meeting_invite_sent_at as string | null) ?? null };
}

async function readSuppression(supabase: SupabaseClient, companyNumber: string): Promise<FirmAfterTheEmail['suppression']> {
	const query = supabase.from(approachTables.suppressed).select('reason, suppressed_at').eq('company_number', companyNumber);
	const { data, error } = await query.maybeSingle();
	if (error) throw error;
	return data === null ? null : { reason: data.reason as string, at: data.suppressed_at as string };
}
