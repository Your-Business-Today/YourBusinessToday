import { error, redirect } from '@sveltejs/kit';
import { requireUser } from '$lib/server/auth/requireUser';
import { findCompanyEmailOrganisationId } from '$lib/server/companyMail/findCompanyEmailOrganisationId';
import { companyEmailHref } from '$lib/components/organisations/organisationPages';
import type { RequestHandler } from './$types';

const seeOther = 303;
const notFound = 404;

/** A filed email's link to a company's own mail opens it in that company's Inbox, wherever the email was filed. */
export const GET: RequestHandler = async ({ locals, params }) => {
	await requireUser(locals);
	const organisationId = await findCompanyEmailOrganisationId(locals.supabase, params.emailId);
	if (organisationId === null) error(notFound, 'No email kept for a company you are on has that id');
	redirect(seeOther, companyEmailHref(organisationId, params.emailId));
};
