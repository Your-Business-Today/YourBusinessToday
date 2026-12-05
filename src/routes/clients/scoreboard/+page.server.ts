import { isHttpError } from '@sveltejs/kit';
import { lastWholeWeekBefore } from '$lib/data/salesScoreboard/scoreboardWeek';
import { loadSalesLeaderboard } from '$lib/server/salesLeaderboard/loadSalesLeaderboard';
import { requireSalesSwitchedOn } from '$lib/server/salesPeople/requireSalesSwitchedOn';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { readSalesScoreboard } from '$lib/server/salesScoreboard/readSalesScoreboard';
import type { PageServerLoad } from './$types';
import type { SalesStanding } from '$lib/data/salesLeaderboard';

const notSwitchedOn = 404;

/** Last week down the sales journey, and who has brought in what at the picked organisation. Staff only. */
export const load: PageServerLoad = async ({ locals, parent }) => {
	await requireStaff(locals);
	const { framePicks } = await parent();
	const [scoreboard, standings] = await Promise.all([
		readSalesScoreboard(locals.supabase, lastWholeWeekBefore(new Date())),
		standingsAt(locals, framePicks?.pickedOrganisationId ?? null)
	]);
	return { scoreboard, standings };
};

/** The picked organisation's standings; none where no organisation is picked or Sales is not switched on for it. */
async function standingsAt(locals: App.Locals, organisationId: string | null): Promise<SalesStanding[]> {
	if (organisationId === null) return [];
	try {
		await requireSalesSwitchedOn(locals, organisationId);
	} catch (failure) {
		if (isHttpError(failure, notSwitchedOn)) return [];
		throw failure;
	}
	return loadSalesLeaderboard(locals.supabase, organisationId);
}
