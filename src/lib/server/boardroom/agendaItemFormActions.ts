import { fail, type RequestEvent } from '@sveltejs/kit';
import { requireBoardroomDirector } from '$lib/server/auth/requireBoardroomDirector';
import { changeBoardroomAgenda } from './changeBoardroomAgenda';
import { answerOf, refusedStatus } from './seatAnswerResult';
import { validateAgendaChange } from '$lib/data/validateAgendaChange';
import { agendaRewordingInputOf, agendaWithdrawalInputOf } from '$lib/data/agendaItemForm';

type MeetingPageEvent = RequestEvent<{ organisationId: string; meetingId: string }>;

async function changeAgenda({ locals, params }: MeetingPageEvent, input: Record<string, unknown>) {
	const { user, organisation } = await requireBoardroomDirector(locals, params.organisationId);
	const change = validateAgendaChange(input);
	if (typeof change === 'string') return fail(refusedStatus, { message: change });
	const director = { accountId: user.id, now: new Date() };
	return answerOf(await changeBoardroomAgenda(locals.supabase, organisation, params.meetingId, change, director));
}

/** The meeting page's forms for an item on its agenda: until the meeting opens, a director rewords it or withdraws it. */
export const agendaItemFormActions = {
	rewordItem: async (event: MeetingPageEvent) => changeAgenda(event, agendaRewordingInputOf(await event.request.formData())),
	withdrawItem: async (event: MeetingPageEvent) => changeAgenda(event, agendaWithdrawalInputOf(await event.request.formData()))
};
