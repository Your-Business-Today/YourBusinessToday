import { fail } from '@sveltejs/kit';
import { requireBoardroomDirector } from '$lib/server/auth/requireBoardroomDirector';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { answerOf, refusedStatus } from './seatAnswerResult';
import { writeBoardroomMinutes } from './writeBoardroomMinutes';
import { minutesWordsInputOf } from '$lib/data/boardMinutesForm';
import { validateMinutesWords } from '$lib/data/validateMinutesWords';
import type { MeetingPageEvent } from './meetingPageEvent';

/** The meeting page's form for the minute-taker's own words, kept as the next version of the minutes. */
export const minutesWritingFormActions = {
	writeMinutes: async ({ locals, params, request }: MeetingPageEvent) => {
		const { user, organisation } = await requireBoardroomDirector(locals, params.organisationId);
		const minutes = validateMinutesWords(minutesWordsInputOf(await request.formData()));
		if (typeof minutes === 'string') return fail(refusedStatus, { message: minutes });
		const minuteTaker = { accountId: user.id, now: new Date() };
		return answerOf(await writeBoardroomMinutes(supabaseServiceClient(), organisation, params.meetingId, minutes.words, minuteTaker));
	}
};
