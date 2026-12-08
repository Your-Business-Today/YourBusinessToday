import { changeApproachAddress } from '$lib/server/approaches/changeApproachAddress';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { objectSchema, readText, textField } from '../actionTypes';
import { postedViaChannels } from '$lib/data/conversationTurn';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** The address an approach goes to, changed as the Pipeline's Change address box changes it. */
export const approachAddressActions: McpAction[] = [
	{
		name: 'change_prospect_approach_address',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary:
			'send the email waiting to go to a firm to another address, or fit its greeting to the address it has; its greeting ' +
			'names someone only when the address is that person’s own mailbox; it sends nothing',
		guidance:
			'Give the address a person asked for. Left out, the email keeps its address and only its greeting is fitted to it: a ' +
			'name the address does not carry, such as "Hi Alex," to sales@, becomes "Hello,". The change is kept in the email’s ' +
			'discussion with the wording it replaced, and a lined up email stays lined up.',
		inputSchema: objectSchema(
			{
				companyNumber: textField('The firm’s company number, as read_pipeline gives it'),
				address: textField('The address the email goes to instead; leave out to keep the one it has')
			},
			['companyNumber']
		),
		run: async (caller, input) => changeAddress(caller, input)
	}
];

async function changeAddress(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const companyNumber = normaliseCompanyNumber(readText(input, 'companyNumber'));
	const notANumber = validateCompanyNumber(companyNumber);
	if (notANumber !== null) return notANumber;
	const speaker = { accountId: caller.accountId, postedVia: postedViaChannels.claude };
	const changed = await changeApproachAddress(caller.supabase, companyNumber, readText(input, 'address'), speaker);
	return typeof changed === 'string' ? changed : changed.said;
}
