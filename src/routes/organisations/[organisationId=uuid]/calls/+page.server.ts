import { error } from '@sveltejs/kit';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { isCallLogMoment, notOnTheCompany, readsCompanyCalls } from '$lib/data/phoneLines/callLogAccess';
import { callLogPageSize, readAllCallGaps, readCallsForCompany } from '$lib/server/phoneLines/archive/readCallArchive';
import type { PageServerLoad } from './$types';

const badRequest = 400;
const forbidden = 403;
const beforeParameter = 'before';

export const load: PageServerLoad = async ({ locals, params, url }) => {
	const { organisation, visitor } = await requireOrganisationAccess(locals, params.organisationId);
	if (!readsCompanyCalls(visitor, organisation.id)) error(forbidden, notOnTheCompany);
	const before = url.searchParams.get(beforeParameter);
	if (before !== null && !isCallLogMoment(before)) error(badRequest, `${beforeParameter} must be a moment, such as 2026-12-17T09:00:00Z`);
	const [calls, gaps] = await Promise.all([readCallsForCompany(locals.supabase, organisation.id, before), readAllCallGaps(locals.supabase)]);
	const isFullPage = calls.length === callLogPageSize;
	const olderPageStart = isFullPage ? (calls.at(-1)?.startedAt ?? null) : null;
	return { organisation, calls, gaps, olderPageStart, isFirstPage: before === null };
};
