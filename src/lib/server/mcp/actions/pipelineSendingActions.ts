import { describeSending } from '$lib/data/approaches/describeSending';
import { describeSkip } from '$lib/data/pipeline/describeSkip';
import { emailSenders, sendsEmailFrom } from '../sendsEmail';
import { objectSchema, readText, textField } from '../actionTypes';
import { sendAllReady, sendFirmApproach } from '$lib/server/approaches/sendReadyApproaches';
import { longestSkipReason } from '$lib/data/pipeline/skipNote';
import { skipFirm } from '$lib/server/pipeline/skipFirm';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const companyNumberField = textField('The firm’s company number, as read_pipeline gives it');
const whySkippedField = textField(`Why the firm is skipped, in the person's words, kept on the firm as a note; may be left out. At most ${longestSkipReason} characters`);
const onlyWhenAsked = 'Only when the person asks for it in this conversation: the email goes to the firm at once and cannot be called back.';

/** The Pipeline's Send, Send all and Skip through the connector, through the same server functions as the page. */
export const pipelineSendingActions: McpAction[] = [
	{
		name: 'send_prospect_approach',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: sendsEmailFrom(emailSenders.approachesFromTheMeetingHost, 'sends the one email ready for a firm on the Pipeline now, as its Send does; refused unless the firm is at Ready to send'),
		guidance: onlyWhenAsked,
		inputSchema: objectSchema({ companyNumber: companyNumberField }, ['companyNumber']),
		run: async (caller, input) => sendFirm(caller, input)
	},
	{
		name: 'send_all_ready_approaches',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: sendsEmailFrom(emailSenders.approachesFromTheMeetingHost, 'sends every email at Ready to send on the Pipeline, as its Send all does, up to today\'s limit while the sending address warms up; the rest stay ready for another day'),
		guidance: onlyWhenAsked,
		inputSchema: objectSchema({}),
		run: async (caller) => describeSending(await sendAllReady(caller.supabase, caller.accountId))
	},
	{
		name: 'skip_prospect',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'takes a picked firm off the Pipeline for good, as its Skip does: it is not researched, written to or sent again, and any unsent email to it is taken out',
		guidance: 'When the person says a firm is not worth approaching, or when the research run finds that a firm breaks a picking rule: a person is the product, it builds systems, rules run it (a UK arm of a foreign group among them), or little information moves through it. Give why in the person\'s words, or name the rule the firm breaks: it is kept on the firm as a note. It cannot be undone from the site.',
		inputSchema: objectSchema({ companyNumber: companyNumberField, why: whySkippedField }, ['companyNumber']),
		run: async (caller, input) => skip(caller, input)
	}
];

async function sendFirm(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const outcome = await sendFirmApproach(caller.supabase, readText(input, 'companyNumber'), caller.accountId);
	return typeof outcome === 'string' ? outcome : describeSending(outcome);
}

async function skip(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const asked = { why: readText(input, 'why'), skippedBy: caller.accountId };
	const skipped = await skipFirm(caller.supabase, readText(input, 'companyNumber'), asked);
	return typeof skipped === 'string' ? skipped : describeSkip(skipped);
}
