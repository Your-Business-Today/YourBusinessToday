import { error, fail, redirect } from '@sveltejs/kit';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { notOnTheCompanyMail, readsCompanyMail } from '$lib/data/companyMail/companyMailAccess';
import { findCompanyEmail } from '$lib/server/companyMail/companyInboxRecord';
import { deleteCompanyEmail } from '$lib/server/companyMail/deleteCompanyEmail';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { organisationHref, organisationPages } from '$lib/components/organisations/organisationPages';
import type { Actions, PageServerLoad } from './$types';

const forbidden = 403;
const notFound = 404;
const seeOther = 303;
const noSuchEmail = 'No such email is kept for this company';

async function requireMailReader(locals: App.Locals, organisationId: string) {
	const access = await requireOrganisationAccess(locals, organisationId);
	if (!readsCompanyMail(access.visitor, access.organisation.id)) error(forbidden, notOnTheCompanyMail);
	return access.organisation;
}

export const load: PageServerLoad = async ({ locals, params }) => {
	const organisation = await requireMailReader(locals, params.organisationId);
	const email = await findCompanyEmail(locals.supabase, organisation.id, params.emailId);
	if (email === null) error(notFound, noSuchEmail);
	return { organisation, email };
};

export const actions = {
	deleteEmail: async ({ locals, params }) => {
		const organisation = await requireMailReader(locals, params.organisationId);
		const deletion = { supabase: locals.supabase, serviceSupabase: supabaseServiceClient(), organisationId: organisation.id, emailId: params.emailId };
		const deleted = await deleteCompanyEmail(deletion);
		if (deleted === null) return fail(notFound, { message: noSuchEmail });
		redirect(seeOther, organisationHref(organisation.id, organisationPages.inbox));
	}
} satisfies Actions;
