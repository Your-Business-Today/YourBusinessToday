import { fail } from '@sveltejs/kit';
import { recordReplyGiven } from './recordReplyGiven';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;

type FormEvent = Pick<RequestEvent, 'locals' | 'request'>;

function fieldOf(form: FormData, field: string): string {
	return String(form.get(field) ?? '').trim();
}

/** Records a reply typed on a firm's card, through the same door as record_approach_reply. */
export const replyFormActions = {
	recordReply: async ({ locals, request }: FormEvent) => {
		const recorder = await requireStaff(locals);
		const form = await request.formData();
		const typed = { fromEmail: fieldOf(form, 'fromEmail'), companyNumber: fieldOf(form, 'companyNumber'), interest: fieldOf(form, 'interest'), summary: fieldOf(form, 'summary') };
		const outcome = await recordReplyGiven(locals.supabase, typed, recorder.id);
		if (!outcome.isRecorded) return fail(badRequest, { message: outcome.message });
		return { message: outcome.message };
	}
};
