import { error } from '@sveltejs/kit';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { notOnTheCompany, readsCompanyCalls } from '$lib/data/phoneLines/callLogAccess';
import { neighbouringWeeks, reviewWeekQueryKey } from '$lib/data/phoneLines/reviewWeek';
import { ukToday } from '$lib/data/ukClock';
import { readWeeklyCallReview } from '$lib/server/phoneLines/archive/readWeeklyCallReview';
import type { PageServerLoad } from './$types';

const badRequest = 400;
const forbidden = 403;

export const load: PageServerLoad = async ({ locals, params, url }) => {
	const { organisation, visitor } = await requireOrganisationAccess(locals, params.organisationId);
	if (!readsCompanyCalls(visitor, organisation.id)) error(forbidden, notOnTheCompany);
	const review = await readWeeklyCallReview(locals.supabase, organisation.id, url.searchParams.get(reviewWeekQueryKey));
	if (typeof review === 'string') error(badRequest, review);
	return { organisation, review, neighbours: neighbouringWeeks(review.week, ukToday()) };
};
