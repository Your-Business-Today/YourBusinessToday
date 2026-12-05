import { fail } from '@sveltejs/kit';
import { describeSending } from '$lib/data/approaches/describeSending';
import { describeSkip } from '$lib/data/pipeline/describeSkip';
import { isSendingLimitChoice, sendingLimitChoices } from '$lib/data/approaches/sendingWarmUp';
import { getProfileFlags } from '$lib/server/auth/getProfileFlags';
import { messagePosted, postApproachMessage } from '$lib/server/approachDiscussion/postApproachMessage';
import { postedViaChannels } from '$lib/data/conversationTurn';
import { describeRanked, rankFirmApproach } from '$lib/server/approachRanking/rankFirmApproach';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { sendAllReady, sendFirmApproach } from './sendReadyApproaches';
import { skipFirm } from '$lib/server/pipeline/skipFirm';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { writeApproachSending } from './approachSending';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;
const forbidden = 403;
const onlyAdministrators = 'Only an administrator turns automatic sending on or off.';
const unknownLimitChoice = 'Send all keeps to today\'s limit or goes over it on purpose; it was asked for neither, so nothing was sent.';
const switchedOn = 'on';

type FormEvent = Pick<RequestEvent, 'locals' | 'request'>;

async function readField(request: Request, field: string): Promise<string> {
	return String((await request.formData()).get(field) ?? '');
}

/** The Pipeline's forms: Send one firm's email, Send all, Skip a firm, move its email to a place at Ready to send, say something in its discussion, and move the automatic switch. */
export const approachFormActions = {
	send: async ({ locals, request }: FormEvent) => {
		const sender = await requireStaff(locals);
		const outcome = await sendFirmApproach(locals.supabase, await readField(request, 'companyNumber'), sender.id);
		if (typeof outcome === 'string') return fail(badRequest, { message: outcome });
		return { message: describeSending(outcome) };
	},
	sendAll: async ({ locals, request }: FormEvent) => {
		const sender = await requireStaff(locals);
		const limitChoice = (await readField(request, 'limit')) || sendingLimitChoices.safe;
		if (!isSendingLimitChoice(limitChoice)) return fail(badRequest, { message: unknownLimitChoice });
		return { message: describeSending(await sendAllReady(locals.supabase, sender.id, limitChoice)) };
	},
	skip: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const asked = { why: String(form.get('why') ?? ''), skippedBy: staff.id };
		const skipped = await skipFirm(locals.supabase, String(form.get('companyNumber') ?? ''), asked);
		if (typeof skipped === 'string') return fail(badRequest, { message: skipped });
		return { message: describeSkip(skipped) };
	},
	rank: async ({ locals, request }: FormEvent) => {
		await requireStaff(locals);
		const form = await request.formData();
		const ranked = await rankFirmApproach(locals.supabase, String(form.get('companyNumber') ?? ''), Number(form.get('place')));
		if (typeof ranked === 'string') return fail(badRequest, { message: ranked });
		return { message: describeRanked(ranked) };
	},
	discuss: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const form = await request.formData();
		const speaker = { accountId: staff.id, postedVia: postedViaChannels.site };
		const refusal = await postApproachMessage(locals.supabase, String(form.get('companyNumber') ?? ''), String(form.get('message') ?? ''), speaker);
		if (refusal !== null) return fail(badRequest, { message: refusal });
		return { message: messagePosted };
	},
	switch: async ({ locals, request }: FormEvent) => {
		const user = await requireStaff(locals);
		const flags = await getProfileFlags(locals.supabase);
		if (!flags.isAdmin) return fail(forbidden, { message: onlyAdministrators });
		const isAutomatic = (await readField(request, 'automatic')) === switchedOn;
		await writeApproachSending(supabaseServiceClient(), isAutomatic, user.id);
		return { message: isAutomatic ? 'Automatic sending is on: every email ready goes out through the working day, up to the day\'s limit.' : 'Automatic sending is off: only the emails a person lines up or sends go.' };
	}
};
