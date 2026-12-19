import { error, redirect } from '@sveltejs/kit';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { notOnTheCompanyMail, readsCompanyMail } from '$lib/data/companyMail/companyMailAccess';
import { findCompanyEmailAttachment, signCompanyEmailAttachmentLink } from '$lib/server/companyMail/companyEmailAttachmentRecord';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

const seeOther = 303;
const forbidden = 403;
const notFound = 404;

/** A file one of the company's emails carried opens through a ten-minute signed link, asked for afresh by a reader on the company each time. */
export const GET: RequestHandler = async ({ locals, params }) => {
	const { organisation, visitor } = await requireOrganisationAccess(locals, params.organisationId);
	if (!readsCompanyMail(visitor, organisation.id)) error(forbidden, notOnTheCompanyMail);
	const attachment = await findCompanyEmailAttachment(locals.supabase, organisation.id, params.attachmentId);
	if (attachment === null) error(notFound, 'No such file is kept on this company’s mail');
	redirect(seeOther, await signCompanyEmailAttachmentLink(supabaseServiceClient(), attachment));
};
