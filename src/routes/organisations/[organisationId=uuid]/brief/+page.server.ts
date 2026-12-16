import { ukToday } from '$lib/data/ukClock';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { readMorningBrief } from '$lib/server/morningBrief/readMorningBrief';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	const { organisation, visitor } = await requireOrganisationAccess(locals, params.organisationId);
	const brief = await readMorningBrief(supabaseServiceClient(), { visitor, organisation, today: ukToday() });
	return { brief, briefOrganisation: { id: organisation.id, name: organisation.name } };
};
