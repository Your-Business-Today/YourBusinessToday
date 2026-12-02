import { findRepliedApproach } from '$lib/server/preOnboarding/findRepliedApproach';
import { objectSchema, readText, textField } from '../actionTypes';
import { preOnboardingLimits, replyInterest } from '$lib/data/preOnboarding/preOnboardingRules';
import { recordApproachReply, type ReplyRecording } from '$lib/server/preOnboarding/recordApproachReply';
import { validateApproachReply } from '$lib/data/preOnboarding/validateApproachReply';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const replyGuidance =
	'Run it while working the consulting inbox, for every email that answers one of our approach emails, after filing it ' +
	`with file_email_to_client. interest is ${replyInterest.interested} when they want to hear more, ask a question or ` +
	`suggest a call; ${replyInterest.notInterested} when they say no or ask us to stop. An out of office or an automatic ` +
	'reply is not a reply: set it aside and do not record it. It sends nothing itself: the daily run emails an interested ' +
	'firm the pre-onboarding questions and a way to book a meeting, from Your Business Today, with one reminder.';

const answers: Record<ReplyRecording, string> = {
	invited: 'Recorded on the lead. The daily run sends them the pre-onboarding questions and a way to book a meeting, with one reminder if nothing comes back.',
	invitedAlready: 'Recorded on the lead. The questions were already queued or sent for this approach, so nothing more goes.',
	stopped: 'Recorded on the lead, and the firm is on the suppressed list: no approach or follow-up will go to it again.'
};

/** A Claude working the inbox records a reply to an approach; the questions and the booking follow without anyone. */
export const approachReplyActions: McpAction[] = [
	{
		name: 'record_approach_reply',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'record a reply to one of our approach emails on its lead: an interested firm is sent the pre-onboarding questions and a way to book by the daily run; one that says no is never approached again',
		guidance: replyGuidance,
		inputSchema: objectSchema(
			{
				fromEmail: textField('The address the reply came from'),
				interest: textField(`${replyInterest.interested} or ${replyInterest.notInterested}`),
				summary: textField(`What they replied, in a line of your own words, at most ${preOnboardingLimits.longestReplySummary} characters`),
				companyNumber: textField('The firm’s company number, only when approaches went to several firms at the sender’s domain')
			},
			['fromEmail', 'interest', 'summary']
		),
		run: async (caller, input) => recordReply(caller, input)
	}
];

async function recordReply(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const reply = validateApproachReply(readText(input, 'fromEmail'), readText(input, 'companyNumber'), readText(input, 'interest'), readText(input, 'summary'));
	if (typeof reply === 'string') return reply;
	const approach = await findRepliedApproach(caller.supabase, reply);
	if (typeof approach === 'string') return approach;
	const recording = await recordApproachReply(caller.supabase, approach, reply, caller.accountId);
	return answers[recording];
}
