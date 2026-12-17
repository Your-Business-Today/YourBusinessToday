import { fail } from '@sveltejs/kit';
import { describeLineUp } from '$lib/data/approaches/describeLineUp';
import { lineUpFirm, lineUpTickedFirms, lineUpTodays, standDownFirm } from './lineUpApproaches';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { sendOnFields } from '$lib/data/approaches/sendOnDay';
import { dailyPaceField } from '$lib/data/approaches/sendingPace';
import { setDailyPace } from '$lib/server/approaches/setDailyPace';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;

type FormEvent = Pick<RequestEvent, 'locals' | 'request'>;

async function companyNumberIn(request: Request): Promise<string> {
	return String((await request.formData()).get('companyNumber') ?? '');
}

/** The firms ticked, and the UK day and time they wait until, both empty when they go at the next sending. */
async function tickedLineUpIn(request: Request) {
	const form = await request.formData();
	const sendOn = { date: String(form.get(sendOnFields.date) ?? ''), time: String(form.get(sendOnFields.time) ?? '') };
	return { companyNumbers: form.getAll('companyNumber').map(String), sendOn };
}

/** The Pipeline's lining up: line one email up or every one ticked, with a day to wait until, stand one down, line up as many of the top of the ranking as can still go today, or set the pace of the hourly sending. */
export const lineUpFormActions = {
	lineUp: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const outcome = await lineUpFirm(locals.supabase, await companyNumberIn(request), staff.id);
		if (typeof outcome === 'string') return fail(badRequest, { message: outcome });
		return { message: describeLineUp(outcome) };
	},
	lineUpTicked: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const { companyNumbers, sendOn } = await tickedLineUpIn(request);
		const outcome = await lineUpTickedFirms(locals.supabase, companyNumbers, staff.id, sendOn);
		if (typeof outcome === 'string') return fail(badRequest, { message: outcome });
		return { message: describeLineUp(outcome) };
	},
	standDown: async ({ locals, request }: FormEvent) => {
		await requireStaff(locals);
		const outcome = await standDownFirm(locals.supabase, await companyNumberIn(request));
		if (typeof outcome === 'string') return fail(badRequest, { message: outcome });
		return { message: describeLineUp(outcome) };
	},
	lineUpTodays: async ({ locals }: FormEvent) => {
		const staff = await requireStaff(locals);
		return { message: describeLineUp(await lineUpTodays(locals.supabase, staff.id)) };
	},
	pace: async ({ locals, request }: FormEvent) => {
		await requireStaff(locals);
		const outcome = await setDailyPace(String((await request.formData()).get(dailyPaceField) ?? ''));
		if (outcome.isRefused) return fail(badRequest, { message: outcome.message });
		return { message: outcome.message };
	}
};
