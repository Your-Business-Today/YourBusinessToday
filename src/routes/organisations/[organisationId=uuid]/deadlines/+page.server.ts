import { fail } from '@sveltejs/kit';
import { ukClockAt } from '$lib/data/ukClock';
import { isDueSoon } from '$lib/data/companyDeadlines/deadlineMarks';
import { entriesDueSoon } from '$lib/data/renewalsRegister/renewalStanding';
import { readRenewalsRegister } from '$lib/server/renewalsRegister/readRenewalsRegister';
import { markedDone, readAgainDone, registrationsSaved } from '$lib/components/deadlines/companyDeadlinesWords';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { readDeadlinesOfOrganisation } from '$lib/server/companyDeadlines/readDeadlinesOfOrganisation';
import { markDeadlineDone } from '$lib/server/companyDeadlines/markDeadlineDone';
import { refreshCompanyDates } from '$lib/server/companyDeadlines/refreshCompanyDates';
import { saveTaxRegistrations } from '$lib/server/companyDeadlines/saveTaxRegistrations';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const deadlinesModule = 'deadlines';

export const load: PageServerLoad = async ({ locals, params }) => {
	const { organisation } = await requireOrganisationModule(locals, params.organisationId, deadlinesModule);
	const today = ukClockAt(new Date()).date;
	const supabase = supabaseServiceClient();
	const [view, register] = await Promise.all([readDeadlinesOfOrganisation(supabase, organisation, today), readRenewalsRegister(supabase, organisation.id, today)]);
	const { deadlines } = view;
	return { view, dueSoon: deadlines.filter((deadline) => isDueSoon(deadline, today)), expiringSoon: entriesDueSoon(register.rows, today) };
};

export const actions = {
	readAgain: async ({ locals, params }) => {
		const { organisation } = await requireOrganisationModule(locals, params.organisationId, deadlinesModule);
		const refreshed = await refreshCompanyDates(supabaseServiceClient(), organisation);
		if (typeof refreshed === 'string') return fail(400, { refusal: refreshed });
		return { message: readAgainDone };
	},
	saveRegistrations: async ({ locals, params, request }) => {
		const { organisation, user } = await requireOrganisationModule(locals, params.organisationId, deadlinesModule);
		const input = Object.fromEntries(await request.formData());
		const keeper = { organisationId: organisation.id, accountId: user.id };
		const saved = await saveTaxRegistrations(supabaseServiceClient(), keeper, input);
		if (typeof saved === 'string') return fail(400, { registrationsRefusal: saved });
		return { message: registrationsSaved };
	},
	markDone: async ({ locals, params, request }) => {
		const { organisation, user } = await requireOrganisationModule(locals, params.organisationId, deadlinesModule);
		const input = Object.fromEntries(await request.formData());
		const marker = { accountId: user.id, today: ukClockAt(new Date()).date };
		const marked = await markDeadlineDone(supabaseServiceClient(), organisation, marker, input);
		if (typeof marked === 'string') return fail(400, { refusal: marked });
		return { message: markedDone };
	}
} satisfies Actions;
