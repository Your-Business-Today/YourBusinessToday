import { ukToday } from '$lib/data/ukClock';
import { monthOfDay, shiftMonth, validateMonthKey } from '$lib/data/books/monthKey';
import { staffKeeperFor } from '$lib/server/staff/staffKeeperFor';
import { readTeamCalendar } from '$lib/server/staff/absence/readTeamCalendar';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { PageServerLoad } from './$types';

const monthBefore = -1;
const monthAfter = 1;

function monthAsked(url: URL): string {
	const asked = url.searchParams.get('month');
	if (validateMonthKey('month', asked) === null) return String(asked);
	return monthOfDay(ukToday());
}

export const load: PageServerLoad = async ({ locals, params, url }) => {
	const keeper = await staffKeeperFor(locals, params.organisationId);
	const month = monthAsked(url);
	const calendar = await readTeamCalendar(supabaseServiceClient(), keeper, month);
	return { calendar, previousMonth: shiftMonth(month, monthBefore), nextMonth: shiftMonth(month, monthAfter) };
};
