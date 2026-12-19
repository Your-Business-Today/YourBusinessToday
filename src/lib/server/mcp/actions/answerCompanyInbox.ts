import { isUuid } from '$lib/data/isUuid';
import { isMoment } from '$lib/data/moments';
import { noSuchCompanyEmail, noSuchCompanyEmailAttachment, notOnTheCompanyMail, readsCompanyMail } from '$lib/data/companyMail/companyMailAccess';
import { findCompanyEmail, findCompanyInbox } from '$lib/server/companyMail/companyInboxRecord';
import { findCompanyEmailAttachment, signCompanyEmailAttachmentLink } from '$lib/server/companyMail/companyEmailAttachmentRecord';
import { deleteCompanyEmail } from '$lib/server/companyMail/deleteCompanyEmail';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { noSuchOrganisation, reachableOrganisation } from '../organisationAccess';
import { readOptionalText, readText } from '../actionTypes';
import { describeAttachmentLink, describeCompanyEmail, describeCompanyInbox } from './describeCompanyInbox';
import type { McpCaller } from '../resolveMcpCaller';

async function companyReadBy(caller: McpCaller, organisationId: string) {
	const organisation = await reachableOrganisation(caller, organisationId);
	if (organisation === null) return noSuchOrganisation;
	if (!readsCompanyMail(caller, organisation.id)) return notOnTheCompanyMail;
	return organisation;
}

/** The company's Inbox, a page at a time, for someone on the company. */
export async function listInbox(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const receivedBefore = readOptionalText(input, 'receivedBefore');
	if (receivedBefore !== null && !isMoment(receivedBefore)) return 'receivedBefore must be a moment, such as 2026-12-17T09:00:00Z.';
	return describeCompanyInbox(organisation.name, await findCompanyInbox(caller.supabase, organisation.id, receivedBefore));
}

/** One of the company's emails in full. */
export async function readOneEmail(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const emailId = readText(input, 'emailId');
	const email = isUuid(emailId) ? await findCompanyEmail(caller.supabase, organisation.id, emailId) : null;
	return email === null ? noSuchCompanyEmail : describeCompanyEmail(email);
}

/** A ten-minute link to one file the company's mail carried. */
export async function fetchAttachment(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const attachmentId = readText(input, 'attachmentId');
	const attachment = isUuid(attachmentId) ? await findCompanyEmailAttachment(caller.supabase, organisation.id, attachmentId) : null;
	if (attachment === null) return noSuchCompanyEmailAttachment;
	return describeAttachmentLink(attachment, await signCompanyEmailAttachmentLink(supabaseServiceClient(), attachment));
}

/** Deletes one of the company's emails and its files, the same command the email's page runs. */
export async function deleteOneEmail(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const emailId = readText(input, 'emailId');
	if (!isUuid(emailId)) return noSuchCompanyEmail;
	const deletion = { supabase: caller.supabase, serviceSupabase: supabaseServiceClient(), organisationId: organisation.id, emailId };
	const subject = await deleteCompanyEmail(deletion);
	return subject === null ? noSuchCompanyEmail : `Deleted the email "${subject}" and the files it carried from ${organisation.name}'s Inbox.`;
}
