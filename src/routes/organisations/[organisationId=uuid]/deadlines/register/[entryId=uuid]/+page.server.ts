import { ukClockAt } from '$lib/data/ukClock';
import { error } from '@sveltejs/kit';
import { findRenewalEntry } from '$lib/server/renewalsRegister/keptRenewalEntries';
import { readRenewalsRegister } from '$lib/server/renewalsRegister/readRenewalsRegister';
import { changeRenewalEntry, unknownEntry } from '$lib/server/renewalsRegister/saveRenewalEntry';
import { registerEntryPress } from '$lib/server/renewalsRegister/registerEntryPress';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const notFound = 404;

export const load: PageServerLoad = async ({ parent, params }) => {
	const { deadlinesOrganisation } = await parent();
	const supabase = supabaseServiceClient();
	const [entry, register] = await Promise.all([findRenewalEntry(supabase, deadlinesOrganisation.id, params.entryId), readRenewalsRegister(supabase, deadlinesOrganisation.id, ukClockAt(new Date()).date)]);
	if (entry === null) error(notFound, unknownEntry);
	return { entry, people: register.people, documents: register.documents };
};

export const actions = {
	change: async (event) => {
		const { entryId } = event.params;
		const press = registerEntryPress((supabase, keeper, input) => changeRenewalEntry(supabase, keeper, entryId, input));
		return press(event);
	}
} satisfies Actions;
