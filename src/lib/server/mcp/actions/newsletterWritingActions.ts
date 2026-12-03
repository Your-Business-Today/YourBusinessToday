import { validateRecordId } from '$lib/data/isUuid';
import { describeIssueInFull, describeIssueInList } from '$lib/data/newsletter/describeNewsletterIssue';
import { newsletterHtml } from '$lib/server/newsletter/newsletterEmail';
import { newsletterSkill } from '$lib/server/newsletter/newsletterSkill';
import { countMailingList } from '$lib/server/newsletter/mailingList';
import { listNewsletterIssues, readNewsletterIssue, reviseIssue, writeNewDraft } from '$lib/server/newsletter/newsletterIssueWriter';
import { newsletterPath } from '$lib/data/newsletterSignUp';
import { companyDetails } from '$lib/data/companyDetails';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { objectSchema, readOptionalText, readText, textField } from '../actionTypes';
import { textBlock, type McpToolAnswer } from '../mcpContent';
import { issueIdField, issueWordingFields, readValidIssueWording } from './newsletterIssueFields';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const noSuchIssue = 'No issue has that id: list_newsletter_issues gives them.';
const previewLeaveAddress = `${companyDetails.websiteUrl}${newsletterPath}`;

/** Writing YBT Weekly over the connector, as the newsletter skill says; nothing here sends. */
export const newsletterWritingActions: McpAction[] = [
	{
		name: 'read_newsletter_skill',
		area: 'brand',
		audience: 'staff',
		isWrite: false,
		summary: 'how every issue of YBT Weekly is written: the message, the sources, the shape, the voice and the steps to send; read it before writing an issue',
		inputSchema: objectSchema({}),
		run: async () => newsletterSkill
	},
	{
		name: 'list_newsletter_issues',
		area: 'brand',
		audience: 'staff',
		isWrite: false,
		summary: 'the latest issues of YBT Weekly, newest first, each with where it stands, and how many are on the mailing list',
		inputSchema: objectSchema({}),
		run: async (caller) => listIssues(caller)
	},
	{
		name: 'read_newsletter_issue',
		area: 'brand',
		audience: 'staff',
		isWrite: false,
		summary: 'one issue of YBT Weekly as written, with the email page it becomes, to show the person before it is approved',
		inputSchema: objectSchema(issueIdField, ['issueId']),
		run: async (caller, input) => readIssue(caller, input)
	},
	{
		name: 'draft_newsletter_issue',
		area: 'brand',
		audience: 'staff',
		isWrite: true,
		summary: 'keep a draft of an issue of YBT Weekly, or rewrite one not yet sending (an approved one goes back to draft); it sends nothing',
		guidance: newsletterSkill,
		inputSchema: objectSchema({ ...issueWordingFields, issueId: textField('The issue to rewrite; leave out for a new issue') }, ['subject', 'body']),
		run: async (caller, input) => draftIssue(caller, input)
	}
];

async function listIssues(caller: McpCaller): Promise<string> {
	const [issues, list] = await Promise.all([listNewsletterIssues(caller.supabase), countMailingList(supabaseServiceClient())]);
	const listSentence = `${list.onTheList} on the mailing list; ${list.left} have left.`;
	if (issues.length === 0) return `No issue written yet. ${listSentence}`;
	return `${listSentence}\n\n${issues.map(describeIssueInList).join('\n')}`;
}

async function readIssue(caller: McpCaller, input: Record<string, unknown>): Promise<McpToolAnswer> {
	const issueId = readText(input, 'issueId');
	const refusal = validateRecordId('issueId', issueId);
	if (refusal !== null) return refusal;
	const issue = await readNewsletterIssue(caller.supabase, issueId);
	if (issue === null) return noSuchIssue;
	const page = { uri: `newsletter-issue:${issue.id}`, mimeType: 'text/html', text: newsletterHtml(issue, previewLeaveAddress) };
	return [textBlock(describeIssueInFull(issue)), { type: 'resource', resource: page }];
}

async function draftIssue(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const wording = readValidIssueWording(input);
	if (typeof wording === 'string') return wording;
	const issueId = readOptionalText(input, 'issueId');
	if (issueId === null) {
		const drafted = await writeNewDraft(caller.supabase, wording, caller.accountId);
		return `Kept as a draft (id: ${drafted.id}). Show it with read_newsletter_issue; nothing is sent until it is approved.`;
	}
	const refusal = validateRecordId('issueId', issueId);
	if (refusal !== null) return refusal;
	const revised = await reviseIssue(caller.supabase, issueId, wording);
	if (revised === null) return 'Not rewritten: no issue has that id, or it has started sending and its words are fixed.';
	return `Rewritten and back to draft (id: ${revised.id}). It needs approving again before it is sent.`;
}
