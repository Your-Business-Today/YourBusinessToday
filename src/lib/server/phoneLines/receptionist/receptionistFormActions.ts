import { fail, type RequestEvent } from '@sveltejs/kit';
import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';
import { requireAdmin } from '$lib/server/admin/requireAdmin';
import { requireUser } from '$lib/server/auth/requireUser';
import { setUpReceptionist } from './setUpReceptionist';
import { stopReceptionist } from './stopReceptionist';

const badRequest = 400;

async function receptionistGivenIn(request: Request): Promise<Record<string, string>> {
	const formData = await request.formData();
	const { lineCode, chatbotId, requestsProjectId } = phoneLineFields;
	return Object.fromEntries([lineCode, chatbotId, requestsProjectId].map((field) => [field, String(formData.get(field) ?? '')]));
}

/** The presses on a line that set its receptionist up, or level with the line, and stop it answering. */
export const receptionistFormActions = {
	setUpReceptionist: async ({ locals, request, url }: RequestEvent) => {
		await requireAdmin(locals);
		const administrator = await requireUser(locals);
		const setUp = { setUpBy: administrator.id, origin: url.origin };
		const answered = await setUpReceptionist(locals.supabase, await receptionistGivenIn(request), setUp);
		if (typeof answered === 'string') return fail(badRequest, { message: answered });
		return { message: `Line ${answered.lineCode} is answered from the pages ${answered.chatbotName} may read.` };
	},
	stopReceptionist: async ({ locals, request }: RequestEvent) => {
		await requireAdmin(locals);
		const stopped = await stopReceptionist(locals.supabase, await receptionistGivenIn(request));
		if (typeof stopped === 'string') return fail(badRequest, { message: stopped });
		return { message: `The receptionist on line ${stopped.lineCode} is stopped: its calls go to voicemail.` };
	}
};
