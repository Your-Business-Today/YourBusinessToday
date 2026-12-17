import { fail } from '@sveltejs/kit';
import { placeHeldReply } from './placeHeldReply';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;

type FormEvent = Pick<RequestEvent, 'locals' | 'request'>;

/** Puts a held reply on the firm staff name on the Pipeline, through the same door as place_held_reply. */
export const heldReplyFormActions = {
	placeHeldReply: async ({ locals, request }: FormEvent) => {
		await requireStaff(locals);
		const form = await request.formData();
		const outcome = await placeHeldReply(locals.supabase, String(form.get('replyId') ?? '').trim(), String(form.get('companyNumber') ?? '').trim());
		if (!outcome.isPlaced) return fail(badRequest, { message: outcome.message });
		return { message: outcome.message };
	}
};
