import { fail } from '@sveltejs/kit';
import { ukClockAt } from '$lib/data/ukClock';
import { isOutOfDate } from '$lib/data/renewalsRegister/renewalStanding';
import { entriesClearedWords } from '$lib/components/deadlines/renewalsRegisterWords';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { clearOutOfDateEntries } from '$lib/server/renewalsRegister/clearOutOfDateEntries';
import { readRenewalsRegister } from '$lib/server/renewalsRegister/readRenewalsRegister';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const refused = 400;

function today(): string {
	return ukClockAt(new Date()).date;
}

export const load: PageServerLoad = async ({ parent }) => {
	const { deadlinesOrganisation } = await parent();
	const { rows } = await readRenewalsRegister(supabaseServiceClient(), deadlinesOrganisation.id, today());
	return { rows: rows.filter((row) => isOutOfDate(row.standing)) };
};

export const actions = {
	clear: async ({ locals, params, request }) => {
		const { organisation, user } = await requireOrganisationModule(locals, params.organisationId, 'deadlines');
		const entryIds = (await request.formData()).getAll('entryIds').map(String);
		const keeper = { organisationId: organisation.id, accountId: user.id };
		const cleared = await clearOutOfDateEntries(supabaseServiceClient(), keeper, entryIds, today());
		if (typeof cleared === 'string') return fail(refused, { refusal: cleared });
		return { message: entriesClearedWords(cleared) };
	}
} satisfies Actions;
