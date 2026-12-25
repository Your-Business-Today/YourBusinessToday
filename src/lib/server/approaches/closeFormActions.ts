import { fail } from '@sveltejs/kit';
import { rewriteApproachClose } from './rewriteApproachClose';
import { postedViaChannels } from '$lib/data/conversationTurn';
import { validateRecordId } from '$lib/data/isUuid';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;

/** The firm card's Rewrite the close form: only the paragraph before the sign-off changes, with why kept in the discussion. */
export const closeFormActions = {
	rewriteClose: async ({ locals, request }: Pick<RequestEvent, 'locals' | 'request'>) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const approachId = String(form.get('approachId') ?? '');
		const notAnId = validateRecordId('approachId', approachId);
		if (notAnId !== null) return fail(badRequest, { message: notAnId });
		const rewrite = { approachId, close: String(form.get('close') ?? ''), whatChanged: String(form.get('whatChanged') ?? '') };
		const speaker = { accountId: staff.id, postedVia: postedViaChannels.site };
		const answer = await rewriteApproachClose(locals.supabase, rewrite, speaker);
		if (!answer.isRewritten) return fail(badRequest, { message: answer.said });
		return { message: answer.said };
	}
};
