import { validateRecordId } from '$lib/data/isUuid';
import { validateEmailAddress } from '$lib/data/emailShape';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { newsletterIssueStates } from '$lib/data/newsletter/newsletterIssueRules';
import { newsletterPath } from '$lib/data/newsletterSignUp';
import { companyDetails } from '$lib/data/companyDetails';
import { approveIssue, readNewsletterIssue } from '$lib/server/newsletter/newsletterIssueWriter';
import { newsletterEmailOf } from '$lib/server/newsletter/newsletterEmail';
import { sendNewsletterRun } from '$lib/server/newsletter/sendNewsletterIssue';
import { describeNewsletterRun } from '$lib/data/newsletter/describeNewsletterRun';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { objectSchema, readText, textField } from '../actionTypes';
import { emailSenders, sendsEmailFrom } from '../sendsEmail';
import { issueIdField } from './newsletterIssueFields';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const noSuchIssue = 'No issue has that id: list_newsletter_issues gives them.';
const testLeaveAddress = `${companyDetails.websiteUrl}${newsletterPath}`;
const testSubjectMark = '[Test] ';
const sendingGuidance =
	'Only on the yes of James, or the director he names, in this chat, after they have read the issue as read_newsletter_issue shows it. ' +
	'Each run writes to the next part of the list; run it again until it says everyone has it. Nobody is written to twice.';

/** Approving and sending YBT Weekly: a test to one address, then the approved issue to everyone on the list. */
export const newsletterSendingActions: McpAction[] = [
	{
		name: 'approve_newsletter_issue',
		area: 'brand',
		audience: 'admin',
		isWrite: true,
		summary: 'approve a draft issue of YBT Weekly as it stands, so it can be sent; it sends nothing',
		guidance: 'Only on the yes of James, or the director he names, in this chat, once they have read the whole issue.',
		inputSchema: objectSchema(issueIdField, ['issueId']),
		run: async (caller, input) => approve(caller, input)
	},
	{
		name: 'send_newsletter_test',
		area: 'brand',
		audience: 'staff',
		isWrite: true,
		summary: sendsEmailFrom(emailSenders.yourBusinessToday, 'email one copy of an issue of YBT Weekly, marked as a test, to the one address given'),
		inputSchema: objectSchema({ ...issueIdField, toEmail: textField('The address the test goes to, usually the person’s own') }, ['issueId', 'toEmail']),
		run: async (caller, input) => sendTest(caller, input)
	},
	{
		name: 'send_newsletter_issue',
		area: 'brand',
		audience: 'admin',
		isWrite: true,
		summary: sendsEmailFrom(emailSenders.yourBusinessToday, 'email an approved issue of YBT Weekly to everyone still on the mailing list, part of the list a run'),
		guidance: sendingGuidance,
		inputSchema: objectSchema(issueIdField, ['issueId']),
		run: async (caller, input) => sendToTheList(caller, input)
	}
];

async function approve(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const issueId = readText(input, 'issueId');
	const refusal = validateRecordId('issueId', issueId);
	if (refusal !== null) return refusal;
	const approved = await approveIssue(caller.supabase, issueId, caller.accountId);
	if (approved === null) return 'Not approved: no draft has that id. An issue already approved or sent stays as it is.';
	return `Approved "${approved.subject}". It goes to the list only when send_newsletter_issue is run on the person’s yes.`;
}

async function sendTest(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const [issueId, toEmail] = [readText(input, 'issueId'), readText(input, 'toEmail').toLowerCase()];
	const refusal = validateRecordId('issueId', issueId) ?? validateEmailAddress('toEmail', toEmail);
	if (refusal !== null) return refusal;
	const issue = await readNewsletterIssue(caller.supabase, issueId);
	if (issue === null) return noSuchIssue;
	const testIssue = { ...issue, subject: `${testSubjectMark}${issue.subject}` };
	const delivery = await sendTransactionalEmail(newsletterEmailOf(testIssue, toEmail, testLeaveAddress));
	if (delivery === emailDeliveries.skipped) return 'Not sent: the site’s email is not set up.';
	if (delivery === emailDeliveries.failed) return 'Not sent: Resend refused it. Try again in a minute.';
	return `Test sent to ${toEmail}.`;
}

async function sendToTheList(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const issueId = readText(input, 'issueId');
	const refusal = validateRecordId('issueId', issueId);
	if (refusal !== null) return refusal;
	const serviceSupabase = supabaseServiceClient();
	const issue = await readNewsletterIssue(caller.supabase, issueId);
	if (issue === null) return noSuchIssue;
	if (issue.state === newsletterIssueStates.draft) return 'Not sent: the issue is a draft. approve_newsletter_issue first, on the person’s yes.';
	if (issue.state === newsletterIssueStates.sent) return 'Already sent to everyone on the list. Nothing more goes.';
	return describeNewsletterRun(await sendNewsletterRun(serviceSupabase, issue));
}
