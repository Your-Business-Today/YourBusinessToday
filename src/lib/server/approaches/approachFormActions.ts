import { fail } from '@sveltejs/kit';
import { approveBatch, rejectBatch } from './reviewApproachBatch';
import { describeBatchSending } from '$lib/data/approaches/describeBatchSending';
import { isUuid } from '$lib/data/isUuid';
import { getProfileFlags } from '$lib/server/auth/getProfileFlags';
import { readOpenBatch } from './approachBatchWriter';
import { askForRedraft } from './approachRedraftWriter';
import { readRedraftNote } from './validateApproachRedraft';
import { removeDraft } from './approachWriter';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { writeApproachSending } from './approachSending';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;
const forbidden = 403;
const notInOpenBatch = 'That email is not a draft in the open batch any more, so nothing was changed.';
const onlyAdministrators = 'Only an administrator turns automatic sending on or off.';
const switchedOn = 'on';

type FormEvent = Pick<RequestEvent, 'locals' | 'request'>;

async function readField(request: Request, field: string): Promise<string> {
	return String((await request.formData()).get(field) ?? '');
}

/** The Approaches page's forms: take one email out, approve or reject the open batch, and move the automatic switch. */
export const approachFormActions = {
	remove: async ({ locals, request }: FormEvent) => {
		await requireStaff(locals);
		const open = await readOpenBatch(locals.supabase);
		const isRemoved = open !== null && (await removeDraft(locals.supabase, await readField(request, 'approachId'), open.id));
		if (!isRemoved) return fail(badRequest, { message: notInOpenBatch });
		return { message: 'Taken out of the batch. Its firm can be drafted for again.' };
	},
	rerun: async ({ locals, request }: FormEvent) => {
		await requireStaff(locals);
		const form = await request.formData();
		const note = readRedraftNote(String(form.get('note') ?? ''));
		if (note !== null && typeof note === 'object') return fail(badRequest, { message: note.refusal });
		const approachId = String(form.get('approachId') ?? '');
		if (!isUuid(approachId)) return fail(badRequest, { message: notInOpenBatch });
		const open = await readOpenBatch(locals.supabase);
		const isAsked = open !== null && (await askForRedraft(locals.supabase, approachId, open.id, note));
		if (!isAsked) return fail(badRequest, { message: notInOpenBatch });
		return { message: 'Queued. The next weekday drafting run writes it again; to have it now, use Copy prompt to add context and paste it into your Claude.' };
	},
	approve: async ({ locals, request }: FormEvent) => {
		const reviewer = await requireStaff(locals);
		const isSentAutomatically = false;
		const outcome = await approveBatch(locals.supabase, await readField(request, 'batchId'), reviewer.id, isSentAutomatically);
		if (typeof outcome === 'string') return fail(badRequest, { message: outcome });
		return { message: describeBatchSending(outcome) };
	},
	reject: async ({ locals, request }: FormEvent) => {
		const reviewer = await requireStaff(locals);
		const outcome = await rejectBatch(locals.supabase, await readField(request, 'batchId'), reviewer.id);
		if (typeof outcome === 'string') return fail(badRequest, { message: outcome });
		return { message: `Rejected: none of its ${outcome} emails will go, and their firms can be drafted for again.` };
	},
	switch: async ({ locals, request }: FormEvent) => {
		const user = await requireStaff(locals);
		const flags = await getProfileFlags(locals.supabase);
		if (!flags.isAdmin) return fail(forbidden, { message: onlyAdministrators });
		const isAutomatic = (await readField(request, 'automatic')) === switchedOn;
		await writeApproachSending(supabaseServiceClient(), isAutomatic, user.id);
		return { message: isAutomatic ? 'Automatic sending is on: the daily run sends each batch without review.' : 'Automatic sending is off: every batch waits for review.' };
	}
};
