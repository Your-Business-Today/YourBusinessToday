import { error, fail } from '@sveltejs/kit';
import { bookLeadMeeting, keepLeadAnswers, type LeadAnswersOutcome } from '$lib/server/preOnboarding/leadAnswersCommands';
import { givenAnswersOf, givenFromSaved, isSavedToComeBack } from '$lib/data/preOnboarding/givenAnswers';
import { readInvitationByToken, readOpenMeetingSlots } from '$lib/server/preOnboarding/answersPage';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { GivenAnswers } from '$lib/data/preOnboarding/validatePreOnboardingAnswers';
import type { PreOnboardingInvitation } from '$lib/data/preOnboarding/preOnboardingInvitation';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Actions, PageServerLoad } from './$types';

const noSuchLink = 'This link does not open any questions: it may have been copied only in part.';
const badRequest = 400;

type LeadPress = (serviceSupabase: SupabaseClient, invitation: PreOnboardingInvitation, given: GivenAnswers) => Promise<LeadAnswersOutcome>;

async function invitationOf(serviceSupabase: SupabaseClient, token: string): Promise<PreOnboardingInvitation> {
	const invitation = await readInvitationByToken(serviceSupabase, token);
	if (invitation === null) error(404, noSuchLink);
	return invitation;
}

async function runLeadPress(token: string, request: Request, press: LeadPress) {
	const serviceSupabase = supabaseServiceClient();
	const invitation = await invitationOf(serviceSupabase, token);
	const given = givenAnswersOf(await request.formData());
	const outcome = await press(serviceSupabase, invitation, given);
	if (outcome.refusal !== null) return fail(badRequest, { message: outcome.refusal, given });
	const isSaved = isSavedToComeBack(given);
	return { bookedAt: outcome.bookedAt, isSaved, given };
}

export const load: PageServerLoad = async ({ params }) => {
	const serviceSupabase = supabaseServiceClient();
	const invitation = await invitationOf(serviceSupabase, params.token);
	const openSlots = invitation.meetingAt === null ? await readOpenMeetingSlots(serviceSupabase) : [];
	const isAnswered = invitation.answeredAt !== null;
	return { firmName: invitation.firmName, bookedAt: invitation.meetingAt, isAnswered, openSlots, saved: givenFromSaved(invitation.answers) };
};

export const actions: Actions = {
	answer: ({ params, request }) => runLeadPress(params.token, request, keepLeadAnswers),
	book: ({ params, request }) => runLeadPress(params.token, request, bookLeadMeeting)
};
