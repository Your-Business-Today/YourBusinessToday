import { lastWholeWeekBefore } from '$lib/data/salesScoreboard/scoreboardWeek';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { readSalesScoreboard } from '$lib/server/salesScoreboard/readSalesScoreboard';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	await requireStaff(locals);
	return { scoreboard: await readSalesScoreboard(locals.supabase, lastWholeWeekBefore(new Date())) };
};
