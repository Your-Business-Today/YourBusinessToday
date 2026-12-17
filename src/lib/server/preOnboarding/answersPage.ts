import type { SupabaseClient } from '@supabase/supabase-js';
import { invitationColumns, invitationsTable, parseInvitationRow } from './preOnboardingRecord';
import { openMeetingSlots } from '$lib/data/preOnboarding/meetingSlots';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import type { MeetingChoice } from '$lib/data/preOnboarding/validateMeetingChoice';
import type { PreOnboardingAnswers } from '$lib/data/preOnboarding/validatePreOnboardingAnswers';
import type { PreOnboardingInvitation } from '$lib/data/preOnboarding/preOnboardingInvitation';

const uuidShape = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const uniqueViolation = '23505';

/** Reads the invitation a link names, as the service, since whoever opens it is not signed in; null for a link that names none. */
export async function readInvitationByToken(serviceSupabase: SupabaseClient, token: string): Promise<PreOnboardingInvitation | null> {
	const isTokenShaped = uuidShape.test(token);
	if (!isTokenShaped) return null;
	const { data, error } = await serviceSupabase.from(invitationsTable).select(invitationColumns).eq('token', token).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	const invitation = parseInvitationRow(data);
	const companies = await readRegisterCompaniesByNumber(serviceSupabase, [invitation.companyNumber]);
	return { ...invitation, firmName: companies.get(invitation.companyNumber)?.name ?? '' };
}

/** The meeting times still free for anyone to book. */
export async function readOpenMeetingSlots(serviceSupabase: SupabaseClient): Promise<string[]> {
	const { data, error } = await serviceSupabase.from(invitationsTable).select('meeting_at').not('meeting_at', 'is', null);
	if (error) throw error;
	return openMeetingSlots(new Date(), data.map((row) => row.meeting_at as string));
}

/**
 * Keeps the answers on the invitation while the lead has not yet sent them; once sent, with isSent, they are marked
 * answered and no longer change. Answers false when they were already sent.
 */
export async function saveAnswers(serviceSupabase: SupabaseClient, invitationId: string, answers: PreOnboardingAnswers, isSent: boolean): Promise<boolean> {
	const answeredAt = isSent ? new Date().toISOString() : null;
	const { data, error } = await serviceSupabase.from(invitationsTable).update({ answers, answered_at: answeredAt }).eq('id', invitationId).is('answered_at', null).select('id');
	if (error) throw error;
	return data.length > 0;
}

/**
 * Keeps the meeting the lead chose; answers false when another lead booked the same time a moment before, which the
 * database's one-booking-a-time index refuses, or when this invitation already holds a meeting.
 */
export async function bookMeeting(serviceSupabase: SupabaseClient, invitationId: string, meeting: MeetingChoice): Promise<boolean> {
	const row = { meeting_at: meeting.meetingAt, meeting_place: meeting.meetingPlace };
	const { data, error } = await serviceSupabase.from(invitationsTable).update(row).eq('id', invitationId).is('meeting_at', null).select('id');
	if (error?.code === uniqueViolation) return false;
	if (error) throw error;
	return data.length > 0;
}
