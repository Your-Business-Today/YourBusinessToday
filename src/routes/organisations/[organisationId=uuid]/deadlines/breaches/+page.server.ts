import { findBreachRecords } from '$lib/server/dataBreaches/keptDataBreaches';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
	const { deadlinesOrganisation } = await parent();
	return { records: await findBreachRecords(supabaseServiceClient(), deadlinesOrganisation.id) };
};
