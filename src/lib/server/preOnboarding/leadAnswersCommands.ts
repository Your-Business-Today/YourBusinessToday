import { bookingRefusals, validateMeetingChoice, type MeetingChoice } from '$lib/data/preOnboarding/validateMeetingChoice';
import { bookMeeting, readOpenMeetingSlots, saveAnswers } from './answersPage';
import { sendMeetingInvites } from './sendMeetingInvites';
import { isSavedToComeBack, singleValuesOf } from '$lib/data/preOnboarding/givenAnswers';
import { validatePreOnboardingAnswers, type GivenAnswers } from '$lib/data/preOnboarding/validatePreOnboardingAnswers';
import type { PreOnboardingInvitation } from '$lib/data/preOnboarding/preOnboardingInvitation';
import type { SupabaseClient } from '@supabase/supabase-js';

/** What a lead's press came to: the meeting now held, if any, or why it was refused. */
export type LeadAnswersOutcome = { bookedAt: string | null; refusal: string | null };

export const answersRefusals = { alreadySent: 'These answers were already sent, so they can no longer change.' } as const;

const refused = (refusal: string): LeadAnswersOutcome => ({ bookedAt: null, refusal });

async function bookChosenMeeting(serviceSupabase: SupabaseClient, invitation: PreOnboardingInvitation, meeting: MeetingChoice): Promise<LeadAnswersOutcome> {
	const isBooked = await bookMeeting(serviceSupabase, invitation.id, meeting);
	if (!isBooked) return refused(bookingRefusals.timeGone);
	await sendMeetingInvites(serviceSupabase, { ...invitation, ...meeting });
	return { bookedAt: meeting.meetingAt, refusal: null };
}

async function meetingChosenWith(serviceSupabase: SupabaseClient, invitation: PreOnboardingInvitation, given: GivenAnswers, isSent: boolean): Promise<MeetingChoice | null | string> {
	const canBook = isSent && invitation.meetingAt === null;
	if (!canBook) return null;
	return validateMeetingChoice(singleValuesOf(given), await readOpenMeetingSlots(serviceSupabase));
}

/**
 * Keeps a lead's tap-card answers: saved to come back to when they pressed Save, else sent, with the meeting they chose when they chose one.
 * Booking is optional; a meeting already held is never moved.
 */
export async function keepLeadAnswers(serviceSupabase: SupabaseClient, invitation: PreOnboardingInvitation, given: GivenAnswers): Promise<LeadAnswersOutcome> {
	const isSent = !isSavedToComeBack(given);
	const answers = validatePreOnboardingAnswers(given);
	if (typeof answers === 'string') return refused(answers);
	const meeting = await meetingChosenWith(serviceSupabase, invitation, given, isSent);
	if (typeof meeting === 'string') return refused(meeting);
	const isKept = await saveAnswers(serviceSupabase, invitation.id, answers, isSent);
	if (!isKept) return refused(answersRefusals.alreadySent);
	if (meeting === null) return { bookedAt: invitation.meetingAt, refusal: null };
	return bookChosenMeeting(serviceSupabase, invitation, meeting);
}

/** Books the meeting a lead chose after sending their answers, or before answering at all. */
export async function bookLeadMeeting(serviceSupabase: SupabaseClient, invitation: PreOnboardingInvitation, given: GivenAnswers): Promise<LeadAnswersOutcome> {
	if (invitation.meetingAt !== null) return { bookedAt: invitation.meetingAt, refusal: null };
	const meeting = validateMeetingChoice(singleValuesOf(given), await readOpenMeetingSlots(serviceSupabase));
	if (meeting === null) return refused(bookingRefusals.noTime);
	if (typeof meeting === 'string') return refused(meeting);
	return bookChosenMeeting(serviceSupabase, invitation, meeting);
}
