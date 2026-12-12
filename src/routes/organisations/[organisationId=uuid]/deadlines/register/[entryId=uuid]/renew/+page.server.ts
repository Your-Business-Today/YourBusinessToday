import { error } from '@sveltejs/kit';
import { ukClockAt } from '$lib/data/ukClock';
import { readRenewalsRegister } from '$lib/server/renewalsRegister/readRenewalsRegister';
import { renewRegisterEntry } from '$lib/server/renewalsRegister/renewRegisterEntry';
import { registerEntryPress } from '$lib/server/renewalsRegister/registerEntryPress';
import { unknownEntry } from '$lib/server/renewalsRegister/saveRenewalEntry';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const notFound = 404;

export const load: PageServerLoad = async ({ parent, params }) => {
	const { deadlinesOrganisation } = await parent();
	const { rows, people, documents } = await readRenewalsRegister(supabaseServiceClient(), deadlinesOrganisation.id, ukClockAt(new Date()).date);
	const entry = rows.find((row) => row.id === params.entryId);
	if (entry === undefined) error(notFound, unknownEntry);
	return { entry, people, documents };
};

export const actions = { renew: registerEntryPress(renewRegisterEntry) } satisfies Actions;
