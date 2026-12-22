import { fail } from '@sveltejs/kit';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { sendApproachTest } from './sendApproachTest';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;

/** The Pipeline card's Send a test form: one copy of the firm's email goes to the address of ours typed. */
export const sendTestFormActions = {
	sendTest: async ({ locals, request }: Pick<RequestEvent, 'locals' | 'request'>) => {
		await requireStaff(locals);
		const form = await request.formData();
		const tested = await sendApproachTest(locals.supabase, String(form.get('companyNumber') ?? ''), String(form.get('address') ?? ''));
		if (typeof tested === 'string') return fail(badRequest, { message: tested });
		return { message: tested.said };
	}
};
