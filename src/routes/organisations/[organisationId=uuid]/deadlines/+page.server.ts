import { fail } from '@sveltejs/kit';
import { ukClockAt } from '$lib/data/ukClock';
import { readAgainDone } from '$lib/components/deadlines/companyDeadlinesWords';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { readDeadlinesOfOrganisation } from '$lib/server/companyDeadlines/readDeadlinesOfOrganisation';
import { refreshCompanyDates } from '$lib/server/companyDeadlines/refreshCompanyDates';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const deadlinesModule = 'deadlines';

export const load: PageServerLoad = async ({ locals, params }) => {
	const { organisation } = await requireOrganisationModule(locals, params.organisationId, deadlinesModule);
	const today = ukClockAt(new Date()).date;
	return { view: await readDeadlinesOfOrganisation(supabaseServiceClient(), organisation, today) };
};

export const actions = {
	readAgain: async ({ locals, params }) => {
		const { organisation } = await requireOrganisationModule(locals, params.organisationId, deadlinesModule);
		const refreshed = await refreshCompanyDates(supabaseServiceClient(), organisation);
		if (typeof refreshed === 'string') return fail(400, { refusal: refreshed });
		return { message: readAgainDone };
	}
} satisfies Actions;
