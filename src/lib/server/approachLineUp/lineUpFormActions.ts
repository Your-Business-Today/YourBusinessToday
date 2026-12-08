import { fail } from '@sveltejs/kit';
import { describeLineUp } from '$lib/data/approaches/describeLineUp';
import { lineUpFirm, lineUpTickedFirms, lineUpTodays, standDownFirm } from './lineUpApproaches';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestEvent } from '@sveltejs/kit';

const badRequest = 400;

type FormEvent = Pick<RequestEvent, 'locals' | 'request'>;

async function companyNumberIn(request: Request): Promise<string> {
	return String((await request.formData()).get('companyNumber') ?? '');
}

async function companyNumbersTickedIn(request: Request): Promise<string[]> {
	return (await request.formData()).getAll('companyNumber').map(String);
}

/** The Pipeline's lining up, which only a person does: line one email up or every one ticked, stand one down, or line up as many of the top of the ranking as can still go today. */
export const lineUpFormActions = {
	lineUp: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const outcome = await lineUpFirm(locals.supabase, await companyNumberIn(request), staff.id);
		if (typeof outcome === 'string') return fail(badRequest, { message: outcome });
		return { message: describeLineUp(outcome) };
	},
	lineUpTicked: async ({ locals, request }: FormEvent) => {
		const staff = await requireStaff(locals);
		const outcome = await lineUpTickedFirms(locals.supabase, await companyNumbersTickedIn(request), staff.id);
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
	}
};
