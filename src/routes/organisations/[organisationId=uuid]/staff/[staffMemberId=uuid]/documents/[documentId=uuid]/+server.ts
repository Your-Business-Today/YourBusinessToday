import { error, redirect } from '@sveltejs/kit';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { staffDocumentLink } from '$lib/server/staff/staffDocumentLink';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

const notFound = 404;
const seeOther = 303;

export const GET: RequestHandler = async ({ locals, params }) => {
	const { organisation, user } = await requireOrganisationModule(locals, params.organisationId, 'staff');
	const keeper = { organisationId: organisation.id, accountId: user.id };
	const fetched = await staffDocumentLink(supabaseServiceClient(), keeper, params.staffMemberId, params.documentId);
	if ('refusal' in fetched) error(notFound, fetched.refusal);
	redirect(seeOther, fetched.link);
};
