import { fail } from '@sveltejs/kit';
import { draftFollowUp } from './draftFollowUp';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { sendFollowUp } from './sendFollowUp';
import type { RequestEvent } from '@sveltejs/kit';

type FormEvent = Pick<RequestEvent, 'locals' | 'request'>;

const badRequest = 400;

function answerOf(outcome: string | { said: string }) {
	if (typeof outcome === 'string') return fail(badRequest, { message: outcome });
	return { message: outcome.said };
}

/** The Pipeline card's follow-up forms: write the next one, and send the one written. */
export const followUpFormActions = {
	draftFollowUp: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		return answerOf(await draftFollowUp(locals.supabase, String(form.get('companyNumber') ?? ''), String(form.get('body') ?? ''), staff.id));
	},
	sendFollowUp: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		return answerOf(await sendFollowUp(locals.supabase, String(form.get('companyNumber') ?? ''), staff.id));
	}
};
