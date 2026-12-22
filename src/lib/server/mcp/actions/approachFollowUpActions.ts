import { approachLimits } from '$lib/data/approaches/approachRules';
import { draftFollowUp } from '$lib/server/followUps/draftFollowUp';
import { emailSenders, sendsEmailFrom } from '../sendsEmail';
import { followUpLimits } from '$lib/data/followUps/followUp';
import { objectSchema, readText, textField } from '../actionTypes';
import { sendFollowUp } from '$lib/server/followUps/sendFollowUp';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const companyNumberField = textField('The company number of a firm at Sent, as read_pipeline gives it');

/** A firm that has not answered is followed up in the thread of its first email, as its Pipeline card does it. */
export const approachFollowUpActions: McpAction[] = [
	{
		name: 'draft_approach_follow_up',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'write the next follow-up to a firm at Sent on the Pipeline, or rewrite the one not yet sent; it sends nothing',
		guidance:
			'read_pipeline for the firm first: it gives the email it was sent and every follow-up so far. Write a short reply to that email, about 60 words, that says one ' +
			'new thing and never repeats the first. It goes under the first email’s subject, so give the words alone; the site adds who we are and the stop link. The writing ' +
			`rules of redraft_prospect_approach hold. A firm is sent ${followUpLimits.mostToAFirm} at most.`,
		inputSchema: objectSchema(
			{ companyNumber: companyNumberField, body: textField(`The follow-up’s words as plain text, a blank line between paragraphs, at most ${approachLimits.longestBody} characters`) },
			['companyNumber', 'body']
		),
		run: async (caller, input) => answerOf(await draftFollowUp(caller.supabase, readText(input, 'companyNumber'), readText(input, 'body'), caller.accountId))
	},
	{
		name: 'send_approach_follow_up',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: sendsEmailFrom(emailSenders.approachesFromTheMeetingHost, 'sends the follow-up written to one firm at Sent now, in the thread of its first email, as its card’s Send follow-up does'),
		guidance:
			'Only when the person asks for it in this conversation, after they have seen its words: it goes to the firm at once and cannot be called back. Refused when the firm ' +
			`has replied or asked us to stop, within ${followUpLimits.fewestDaysApart} days of the last email to it, and past the day’s limit, which first emails and follow-ups share.`,
		inputSchema: objectSchema({ companyNumber: companyNumberField }, ['companyNumber']),
		run: async (caller, input) => send(caller, input)
	}
];

function answerOf(outcome: string | { said: string }): string {
	return typeof outcome === 'string' ? outcome : outcome.said;
}

async function send(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	return answerOf(await sendFollowUp(caller.supabase, readText(input, 'companyNumber'), caller.accountId));
}
