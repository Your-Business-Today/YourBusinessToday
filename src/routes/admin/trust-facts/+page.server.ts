import { fail } from '@sveltejs/kit';
import { heldTrustFacts } from '$lib/data/trustAndSecurity/trustFact';
import { everyTrustFactKey } from '$lib/data/trustAndSecurity/trustFactKeys';
import { ukClockAt } from '$lib/data/ukClock';
import { requireAdmin } from '$lib/server/admin/requireAdmin';
import { requireUser } from '$lib/server/auth/requireUser';
import { readTrustFacts } from '$lib/server/trustFacts/readTrustFacts';
import { recordTrustFact } from '$lib/server/trustFacts/recordTrustFact';
import type { Actions, PageServerLoad } from './$types';

const badRequest = 400;

export const load: PageServerLoad = async ({ locals }) => {
	await requireAdmin(locals);
	const today = ukClockAt(new Date()).date;
	return { facts: heldTrustFacts(await readTrustFacts(locals.supabase), today), factCount: everyTrustFactKey.length };
};

export const actions = {
	record: async ({ locals, request }) => {
		await requireAdmin(locals);
		const administrator = await requireUser(locals);
		const formData = await request.formData();
		const given = Object.fromEntries([...formData.entries()].map(([field, value]) => [field, String(value)]));
		const recorded = await recordTrustFact(locals.supabase, given, administrator.id);
		if (typeof recorded === 'string') return fail(badRequest, { message: recorded });
		return { message: `Recorded: ${recorded.statement}` };
	}
} satisfies Actions;
