import { factsInForce } from '$lib/data/trustAndSecurity/trustFact';
import { ukClockAt } from '$lib/data/ukClock';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { readTrustFacts } from '$lib/server/trustFacts/readTrustFacts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	await requireStaff(locals);
	const today = ukClockAt(new Date()).date;
	const facts = await readTrustFacts(locals.supabase);
	return { factsInForce: [...factsInForce(facts, today).values()] };
};
