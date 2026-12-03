import type { SupabaseClient } from '@supabase/supabase-js';
import { invitationColumns, invitationsTable, parseInvitationRow } from './preOnboardingRecord';
import { openMeetingSlots } from '$lib/data/preOnboarding/meetingSlots';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import type { PreOnboardingBooking } from '$lib/data/preOnboarding/validatePreOnboardingAnswers';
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
 * Keeps the answers and the meeting on the invitation; answers false when another prospect booked the same time a
 * moment before, which the database's one-booking-a-time index refuses.
 */
export async function saveBooking(serviceSupabase: SupabaseClient, invitationId: string, booking: PreOnboardingBooking): Promise<boolean> {
	const row = { answers: booking.answers, meeting_at: booking.meetingAt, meeting_place: booking.meetingPlace, answered_at: new Date().toISOString() };
	const { error } = await serviceSupabase.from(invitationsTable).update(row).eq('id', invitationId).is('answered_at', null);
	if (error?.code === uniqueViolation) return false;
	if (error) throw error;
	return true;
}
