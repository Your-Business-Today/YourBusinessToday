import { error } from '@sveltejs/kit';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { notOnTheCompany, readsCompanyCalls } from '$lib/data/phoneLines/callLogAccess';
import { readCallForCompany } from '$lib/server/phoneLines/archive/readCallArchive';
import type { PageServerLoad } from './$types';

const forbidden = 403;
const notFound = 404;

export const load: PageServerLoad = async ({ locals, params }) => {
	const { organisation, visitor } = await requireOrganisationAccess(locals, params.organisationId);
	if (!readsCompanyCalls(visitor, organisation.id)) error(forbidden, notOnTheCompany);
	const call = await readCallForCompany(locals.supabase, organisation.id, params.callId);
	if (call === null) error(notFound, 'No such call is kept for this company');
	return { organisation, call };
};
