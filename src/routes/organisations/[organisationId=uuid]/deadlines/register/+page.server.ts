import { readRenewalsRegister } from '$lib/server/renewalsRegister/readRenewalsRegister';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
	const { deadlinesOrganisation } = await parent();
	const register = await readRenewalsRegister(supabaseServiceClient(), deadlinesOrganisation.id);
	return { rows: register.rows };
};
