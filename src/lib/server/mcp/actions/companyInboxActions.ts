import { objectSchema, textField, type McpAction } from '../actionTypes';
import { deleteOneEmail, fetchAttachment, listInbox, readOneEmail } from './answerCompanyInbox';
import { organisationIdField } from './organisationDetailsFields';

const inboxGuidance =
	'Mail sent to the company’s own address, <handle>@mail.yourbusiness.today, kept by YBT with the files it carried until someone on the company deletes it. ' +
	'Only people on the company read it. Arriving mail is never acted on by itself: triage it with the ybt-inbox command on that address.';
const emailIdField = textField('The emailId list_company_inbox gives');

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
