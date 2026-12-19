import { isUuid } from '$lib/data/isUuid';
import { isMoment } from '$lib/data/moments';
import { noSuchCompanyEmail, noSuchCompanyEmailAttachment, notOnTheCompanyMail, readsCompanyMail } from '$lib/data/companyMail/companyMailAccess';
import { findCompanyEmail, findCompanyInbox } from '$lib/server/companyMail/companyInboxRecord';
import { findCompanyEmailAttachment, signCompanyEmailAttachmentLink } from '$lib/server/companyMail/companyEmailAttachmentRecord';
import { deleteCompanyEmail } from '$lib/server/companyMail/deleteCompanyEmail';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { noSuchOrganisation, reachableOrganisation } from '../organisationAccess';
import { objectSchema, readOptionalText, readText, textField, type McpAction } from '../actionTypes';
import { describeAttachmentLink, describeCompanyEmail, describeCompanyInbox } from './describeCompanyInbox';
import { organisationIdField } from './organisationDetailsFields';
import type { McpCaller } from '../resolveMcpCaller';

const inboxGuidance =
	'Mail sent to the company’s own address, <handle>@mail.yourbusiness.today, kept by YBT with the files it carried until someone on the company deletes it. ' +
	'Only people on the company read it. Arriving mail is never acted on by itself: triage it with the ybt-inbox command on that address.';
const emailIdField = textField('The emailId list_company_inbox gives');

async function companyReadBy(caller: McpCaller, organisationId: string) {
	const organisation = await reachableOrganisation(caller, organisationId);
	if (organisation === null) return noSuchOrganisation;
	if (!readsCompanyMail(caller, organisation.id)) return notOnTheCompanyMail;
	return organisation;
}

async function listInbox(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const receivedBefore = readOptionalText(input, 'receivedBefore');
	if (receivedBefore !== null && !isMoment(receivedBefore)) return 'receivedBefore must be a moment, such as 2026-12-17T09:00:00Z.';
	return describeCompanyInbox(organisation.name, await findCompanyInbox(caller.supabase, organisation.id, receivedBefore));
}

async function readOneEmail(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const emailId = readText(input, 'emailId');
	const email = isUuid(emailId) ? await findCompanyEmail(caller.supabase, organisation.id, emailId) : null;
	return email === null ? noSuchCompanyEmail : describeCompanyEmail(email);
}

async function fetchAttachment(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const attachmentId = readText(input, 'attachmentId');
	const attachment = isUuid(attachmentId) ? await findCompanyEmailAttachment(caller.supabase, organisation.id, attachmentId) : null;
	if (attachment === null) return noSuchCompanyEmailAttachment;
	return describeAttachmentLink(attachment, await signCompanyEmailAttachmentLink(supabaseServiceClient(), attachment));
}

async function deleteOneEmail(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await companyReadBy(caller, readText(input, 'organisationId'));
	if (typeof organisation === 'string') return organisation;
	const emailId = readText(input, 'emailId');
	if (!isUuid(emailId)) return noSuchCompanyEmail;
	const deletion = { supabase: caller.supabase, serviceSupabase: supabaseServiceClient(), organisationId: organisation.id, emailId };
	const subject = await deleteCompanyEmail(deletion);
	return subject === null ? noSuchCompanyEmail : `Deleted the email "${subject}" and the files it carried from ${organisation.name}'s Inbox.`;
}

export const companyInboxActions: McpAction[] = [
	{
		name: 'list_company_inbox',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: "the mail sent to a company's own address, newest first, each with who sent it, its subject and how many files it carried; its Inbox page shows the same",
		guidance: inboxGuidance,
		inputSchema: objectSchema(
			{ organisationId: organisationIdField, receivedBefore: textField('For an older page: the receivedAt of the last email the page before gave') },
			['organisationId']
		),
		run: listInbox
	},
	{
		name: 'read_company_email',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: "one email sent to a company's address in full: who sent it to whom, its words and the files it carried; the email's page shows the same",
		guidance: inboxGuidance,
		inputSchema: objectSchema({ organisationId: organisationIdField, emailId: emailIdField }, ['organisationId', 'emailId']),
		run: readOneEmail
	},
	{
		name: 'read_company_email_attachment',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: "a ten-minute link that fetches one file an email to a company's address carried; the file's link on the email's page does the same",
		guidance: inboxGuidance,
		inputSchema: objectSchema(
			{ organisationId: organisationIdField, attachmentId: textField('The attachmentId read_company_email gives') },
			['organisationId', 'attachmentId']
		),
		run: fetchAttachment
	},
	{
		name: 'delete_company_email',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: "delete one email from a company's Inbox, with the files it carried; the same as Delete email on the email's page",
		guidance: 'Only on the word of someone on the company: a deleted email cannot be brought back. Nothing deletes mail by itself, and triage never does.',
		inputSchema: objectSchema({ organisationId: organisationIdField, emailId: emailIdField }, ['organisationId', 'emailId']),
		run: deleteOneEmail
	}
];
