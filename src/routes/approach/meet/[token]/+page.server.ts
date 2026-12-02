import { error, fail } from '@sveltejs/kit';
import { bookingRefusals, validatePreOnboardingAnswers } from '$lib/data/preOnboarding/validatePreOnboardingAnswers';
import { readInvitationByToken, readOpenMeetingSlots, saveBooking } from '$lib/server/preOnboarding/answersPage';
import { sendMeetingInvites } from '$lib/server/preOnboarding/sendMeetingInvites';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const noSuchLink = 'This link does not open any questions: it may have been copied only in part.';

function givenAnswers(formData: FormData): Record<string, string> {
	return Object.fromEntries([...formData.entries()].map(([key, value]) => [key, String(value)]));
}

export const load: PageServerLoad = async ({ params }) => {
	const serviceSupabase = supabaseServiceClient();
	const invitation = await readInvitationByToken(serviceSupabase, params.token);
	if (invitation === null) error(404, noSuchLink);
	const openSlots = invitation.answeredAt === null ? await readOpenMeetingSlots(serviceSupabase) : [];
	return { firmName: invitation.firmName, bookedAt: invitation.meetingAt, openSlots };
};

export const actions: Actions = {
	book: async ({ params, request }) => {
		const serviceSupabase = supabaseServiceClient();
		const invitation = await readInvitationByToken(serviceSupabase, params.token);
		if (invitation === null) error(404, noSuchLink);
		if (invitation.meetingAt !== null) return { bookedAt: invitation.meetingAt };
		const given = givenAnswers(await request.formData());
		const booking = validatePreOnboardingAnswers(given, await readOpenMeetingSlots(serviceSupabase));
		if (typeof booking === 'string') return fail(400, { message: booking, given });
		const isSaved = await saveBooking(serviceSupabase, invitation.id, booking);
		if (!isSaved) return fail(409, { message: bookingRefusals.timeGone, given });
		await sendMeetingInvites(serviceSupabase, { ...invitation, ...booking });
		return { bookedAt: booking.meetingAt };
	}
};
