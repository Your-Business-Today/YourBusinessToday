import { ukClockAt } from '$lib/data/ukClock';
import { readRenewalsRegister } from '$lib/server/renewalsRegister/readRenewalsRegister';
import { addRenewalEntry } from '$lib/server/renewalsRegister/saveRenewalEntry';
import { registerEntryPress } from '$lib/server/renewalsRegister/registerEntryPress';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
	const { deadlinesOrganisation } = await parent();
	const { people, documents } = await readRenewalsRegister(supabaseServiceClient(), deadlinesOrganisation.id, ukClockAt(new Date()).date);
	return { people, documents };
};

export const actions = { add: registerEntryPress(addRenewalEntry) } satisfies Actions;
