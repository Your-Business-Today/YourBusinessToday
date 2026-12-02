import type { SupabaseClient } from '@supabase/supabase-js';
import { emailDeliveries, type EmailDelivery } from '$lib/data/emailDelivery';
import { guestInviteEmailOf, hostInviteEmailOf } from './meetingInviteEmail';
import { invitationsTable } from './preOnboardingRecord';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import type { BookedMeeting } from './bookedMeeting';

const inviteSentColumn = 'meeting_invite_sent_at';

/**
 * Sends the calendar invite to Nigel and to the prospect, then records that it went. Sending it again, when one of
 * the two failed, updates the same event in a diary that already holds it rather than adding a second.
 */
export async function sendMeetingInvites(supabase: SupabaseClient, meeting: BookedMeeting): Promise<EmailDelivery> {
	const toHost = await sendTransactionalEmail(hostInviteEmailOf(meeting));
	if (toHost !== emailDeliveries.sent) return toHost;
	const toGuest = await sendTransactionalEmail(guestInviteEmailOf(meeting));
	if (toGuest !== emailDeliveries.sent) return toGuest;
	const { error } = await supabase.from(invitationsTable).update({ [inviteSentColumn]: new Date().toISOString() }).eq('id', meeting.id);
	if (error) throw error;
	return emailDeliveries.sent;
}

/** The ids of the booked meetings whose invite has not gone yet. */
export async function readMeetingIdsToInvite(supabase: SupabaseClient): Promise<string[]> {
	const query = supabase.from(invitationsTable).select('id').not('meeting_at', 'is', null);
	const { data, error } = await query.is(inviteSentColumn, null).order('meeting_at');
	if (error) throw error;
	return data.map((row) => row.id as string);
}
