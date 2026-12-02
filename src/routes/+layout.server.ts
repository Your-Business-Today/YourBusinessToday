import { readFramePicks } from '$lib/server/frame/readFramePicks';
import { readSignedInStanding, signedOutStanding } from '$lib/server/auth/readSignedInStanding';
import { readSalesJourneyCountsFor } from '$lib/server/salesJourney/readSalesJourneyCounts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
	const { user } = await locals.safeGetSession();
	if (user === null) return { ...signedOutStanding, framePicks: null, salesJourneyCounts: null };
	const [standing, framePickReading] = await Promise.all([
		readSignedInStanding(locals, user),
		readFramePicks(locals, user.id, locals.rememberedPicks)
	]);
	const { picks } = framePickReading;
	const salesJourneyCounts = await readSalesJourneyCountsFor(locals.supabase, standing, picks);
	return { ...standing, framePicks: picks, salesJourneyCounts };
};
