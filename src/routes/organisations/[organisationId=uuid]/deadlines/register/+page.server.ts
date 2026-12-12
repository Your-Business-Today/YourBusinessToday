import { ukClockAt } from '$lib/data/ukClock';
import { isOutOfDate } from '$lib/data/renewalsRegister/renewalStanding';
import { readRenewalsRegister } from '$lib/server/renewalsRegister/readRenewalsRegister';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
	const { deadlinesOrganisation } = await parent();
	const { rows } = await readRenewalsRegister(supabaseServiceClient(), deadlinesOrganisation.id, ukClockAt(new Date()).date);
	return { rows, outOfDateCount: rows.filter((row) => isOutOfDate(row.standing)).length };
};
