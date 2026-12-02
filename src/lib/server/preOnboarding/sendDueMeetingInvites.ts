import type { SupabaseClient } from '@supabase/supabase-js';
import { emailDeliveries, type EmailDelivery } from '$lib/data/emailDelivery';
import { isBookedMeeting } from './bookedMeeting';
import { readInvitationById } from './readInvitationById';
import { readMeetingIdsToInvite, sendMeetingInvites } from './sendMeetingInvites';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';

type InviteTally = Record<EmailDelivery, number>;

async function inviteOne(supabase: SupabaseClient, invitationId: string): Promise<EmailDelivery> {
	const invitation = await readInvitationById(supabase, invitationId);
	if (invitation === null || !isBookedMeeting(invitation)) return emailDeliveries.skipped;
	return sendMeetingInvites(supabase, invitation);
}

/** Sends every meeting invite the answers page could not, one booking at a time, stopping if email is not set up. */
export async function sendDueMeetingInvites(supabase: SupabaseClient): Promise<InviteTally> {
	const tally: InviteTally = { sent: 0, skipped: 0, failed: 0 };
	for (const invitationId of await readMeetingIdsToInvite(supabase)) {
		const delivery = await inviteOne(supabase, invitationId);
		tally[delivery]++;
		if (delivery === emailDeliveries.skipped) break;
	}
	return tally;
}

/** The day's run with the meeting invites added to what the questions and reminders did. */
export async function withMeetingInvites(supabase: SupabaseClient, questions: WatchOutcome): Promise<WatchOutcome> {
	const invites = await sendDueMeetingInvites(supabase);
	const note = `${questions.note} ${invites.sent} meeting invites sent, ${invites.failed} failed and left for the next run.`;
	return { ...questions, rowsWritten: questions.rowsWritten + invites.sent, note };
}
