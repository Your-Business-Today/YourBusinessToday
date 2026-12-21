import { error } from '@sveltejs/kit';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { notOnTheCompany, readsCompanyCalls } from '$lib/data/phoneLines/callLogAccess';
import { failurePeriodQueryKeys } from '$lib/data/phoneLines/alerts/failurePeriod';
import { readCallFailureSummary } from '$lib/server/phoneLines/alerts/readCallFailureSummary';
import type { PageServerLoad } from './$types';

const badRequest = 400;
const forbidden = 403;

export const load: PageServerLoad = async ({ locals, params, url }) => {
	const { organisation, visitor } = await requireOrganisationAccess(locals, params.organisationId);
	if (!readsCompanyCalls(visitor, organisation.id)) error(forbidden, notOnTheCompany);
	const firstDay = url.searchParams.get(failurePeriodQueryKeys.firstDay);
	const lastDay = url.searchParams.get(failurePeriodQueryKeys.lastDay);
	const reading = await readCallFailureSummary(locals.supabase, organisation.id, firstDay, lastDay);
	if (typeof reading === 'string') error(badRequest, reading);
	return { organisation, reading };
};
