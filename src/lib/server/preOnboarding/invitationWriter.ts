import type { SupabaseClient } from '@supabase/supabase-js';
import { daysBeforeReminder } from '$lib/data/preOnboarding/preOnboardingRules';
import { invitationColumns, invitationsTable, parseInvitationRow } from './preOnboardingRecord';
import type { PreOnboardingInvitation } from '$lib/data/preOnboarding/preOnboardingInvitation';

const dayInMilliseconds = 24 * 60 * 60 * 1000;

/** Which date an email stamps on its invitation once it has gone. */
export const stampedOnSending = { invitation: 'invited_at', reminder: 'reminded_at' } as const;

export type SendingStamp = (typeof stampedOnSending)[keyof typeof stampedOnSending];

/** The replies whose questions have not gone yet, the oldest first. */
export async function readInvitationsToSend(supabase: SupabaseClient): Promise<PreOnboardingInvitation[]> {
	const query = supabase.from(invitationsTable).select(invitationColumns).is('invited_at', null);
	const { data, error } = await query.order('replied_at');
	if (error) throw error;
	return data.map(parseInvitationRow);
}

/** The invitations sent long enough ago with nothing back and no reminder yet, the oldest first. */
export async function readInvitationsToRemind(supabase: SupabaseClient, now: Date): Promise<PreOnboardingInvitation[]> {
	const sentBefore = new Date(now.getTime() - daysBeforeReminder * dayInMilliseconds).toISOString();
	const query = supabase.from(invitationsTable).select(invitationColumns).lte('invited_at', sentBefore);
	const { data, error } = await query.is('reminded_at', null).is('answered_at', null).order('invited_at');
	if (error) throw error;
	return data.map(parseInvitationRow);
}

/** Records that an email went, so it never goes twice. */
export async function stampSending(supabase: SupabaseClient, invitationId: string, stamp: SendingStamp): Promise<void> {
	const { error } = await supabase.from(invitationsTable).update({ [stamp]: new Date().toISOString() }).eq('id', invitationId);
	if (error) throw error;
}
