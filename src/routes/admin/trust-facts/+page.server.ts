import { fail } from '@sveltejs/kit';
import { heldPortals } from '$lib/data/trustAndSecurity/portalProviders';
import { heldTrustFacts } from '$lib/data/trustAndSecurity/trustFact';
import { everyTrustFactKey } from '$lib/data/trustAndSecurity/trustFactKeys';
import { ukClockAt } from '$lib/data/ukClock';
import { requireAdmin } from '$lib/server/admin/requireAdmin';
import { requireUser } from '$lib/server/auth/requireUser';
import { readPortalProviders } from '$lib/server/trustFacts/readPortalProviders';
import { readTrustFacts } from '$lib/server/trustFacts/readTrustFacts';
import { recordPortalProviders } from '$lib/server/trustFacts/recordPortalProviders';
import { recordTrustFact } from '$lib/server/trustFacts/recordTrustFact';
import type { Actions, PageServerLoad } from './$types';

const badRequest = 400;

export const load: PageServerLoad = async ({ locals }) => {
	await requireAdmin(locals);
	const today = ukClockAt(new Date()).date;
	const facts = heldTrustFacts(await readTrustFacts(locals.supabase), today);
	const portals = heldPortals(await readPortalProviders(locals.supabase), today);
	return { facts, factCount: everyTrustFactKey.length, portals };
};

async function givenFields(request: Request): Promise<Record<string, string>> {
	const formData = await request.formData();
	return Object.fromEntries([...formData.entries()].map(([field, value]) => [field, String(value)]));
}

export const actions = {
	record: async ({ locals, request }) => {
		await requireAdmin(locals);
		const administrator = await requireUser(locals);
		const recorded = await recordTrustFact(locals.supabase, await givenFields(request), administrator.id);
		if (typeof recorded === 'string') return fail(badRequest, { message: recorded });
		return { message: `Recorded: ${recorded.statement}` };
	},
	recordPortal: async ({ locals, request }) => {
		await requireAdmin(locals);
		const administrator = await requireUser(locals);
		const recorded = await recordPortalProviders(locals.supabase, await givenFields(request), administrator.id);
		if (typeof recorded === 'string') return fail(badRequest, { message: recorded });
		return { message: `Recorded the portal's providers: ${recorded.statement}` };
	}
} satisfies Actions;
