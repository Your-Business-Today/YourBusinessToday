import { fail } from '@sveltejs/kit';
import { requireBoardroomDirector } from '$lib/server/auth/requireBoardroomDirector';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { addBoardroomPaper } from './addBoardroomPaper';
import { recordBoardroomPaperUpload } from './recordBoardroomPaperUpload';
import { answerOf, refusedStatus } from './seatAnswerResult';
import { boardPaperFields, boardPaperInputOf } from '$lib/data/boardPaperForm';
import { validateBoardroomPaper } from '$lib/data/validateBoardroomPaper';
import { validateRecordId } from '$lib/data/isUuid';
import type { MeetingPageEvent } from './meetingPageEvent';

/** The meeting page's forms for a paper on an agenda item: a note is kept at once, a file is sent to a signed link and then recorded. */
export const boardPaperFormActions = {
	addPaper: async ({ locals, params, request }: MeetingPageEvent) => {
		const { user, organisation } = await requireBoardroomDirector(locals, params.organisationId);
		const draft = validateBoardroomPaper(boardPaperInputOf(await request.formData()));
		if (typeof draft === 'string') return fail(refusedStatus, { message: draft });
		const director = { accountId: user.id, now: new Date() };
		const added = await addBoardroomPaper(supabaseServiceClient(), organisation, params.meetingId, draft, director);
		if (added.upload === null) return answerOf(added);
		const { paperId, uploadUrl } = added.upload;
		return { paperId, uploadUrl };
	},
	recordPaper: async ({ locals, params, request }: MeetingPageEvent) => {
		const { user, organisation } = await requireBoardroomDirector(locals, params.organisationId);
		const form = await request.formData();
		const paperId = String(form.get(boardPaperFields.paperId) ?? '');
		const notAnId = validateRecordId(boardPaperFields.paperId, paperId);
		if (notAnId !== null) return fail(refusedStatus, { message: notAnId });
		const director = { accountId: user.id, now: new Date() };
		return answerOf(await recordBoardroomPaperUpload(supabaseServiceClient(), organisation, paperId, director));
	}
};
