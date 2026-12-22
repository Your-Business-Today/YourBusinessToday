import { emailSenders, sendsEmailFrom } from '../sendsEmail';
import { objectSchema, readText, textField } from '../actionTypes';
import { sendApproachTest } from '$lib/server/approaches/sendApproachTest';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** One copy of an approach email to an address of ours, sent as the Pipeline card's Send a test sends it. */
export const sendApproachTestAction: McpAction = {
	name: 'send_approach_test',
	area: 'clients',
	audience: 'staff',
	isWrite: true,
	summary: sendsEmailFrom(
		emailSenders.approachesFromTheMeetingHost,
		'sends one copy of a firm’s approach email, sent or not, to an address of our own, to see whether it lands in the inbox or in junk; the firm is sent nothing'
	),
	guidance:
		'Only when the person asks for it in this conversation, to an address they give that is theirs or a colleague’s. The copy is worded exactly as the firm ' +
		'would get it and is not marked as a test, since other words could land elsewhere; its stop link stops nobody. An address an approach email is written to is ' +
		'refused. Send one to a Gmail and one to an Outlook address, then ask which folder each arrived in.',
	inputSchema: objectSchema(
		{
			companyNumber: textField('The company number of the firm whose email is tested, as read_pipeline gives it'),
			address: textField('The address of ours the copy goes to')
		},
		['companyNumber', 'address']
	),
	run: async (caller, input) => sendTest(caller, input)
};

async function sendTest(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const tested = await sendApproachTest(caller.supabase, readText(input, 'companyNumber'), readText(input, 'address'));
	return typeof tested === 'string' ? tested : tested.said;
}
