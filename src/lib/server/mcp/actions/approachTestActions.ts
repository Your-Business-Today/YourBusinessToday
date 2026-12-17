import { describeTestResults } from '$lib/data/approaches/testResults';
import { labelApproachTest } from '$lib/server/approaches/labelApproachTest';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { objectSchema, readText, textField } from '../actionTypes';
import { readTestLabelSent, testLabelProperties } from './approachTestLabelInput';
import { readTestResults } from '$lib/server/approaches/readTestResults';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** Outreach tested in rounds: each email's round and version, set as the card's Test round form sets it, and the results by each. */
export const approachTestActions: McpAction[] = [
	{
		name: 'label_prospect_approach_test',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'give a firm’s approach email, sent or not, the test round and version it belongs to, or clear them; it sends nothing and a lined up email stays lined up',
		guidance:
			'Outreach is tested in rounds of emails, changing one thing each round, and the version names the wording a round tried, ' +
			'such as C1 against C2. Give the round and version a person asked for; leave both out to clear them. ' +
			'read_approach_test_results then counts the sent emails by each.',
		inputSchema: objectSchema({ companyNumber: textField('The firm’s company number, as read_pipeline gives it'), ...testLabelProperties }, ['companyNumber']),
		run: async (caller, input) => labelTest(caller, input)
	},
	{
		name: 'read_approach_test_results',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'the sent approach emails counted by test round and version, as the Pipeline’s Test rounds table shows them: sent, replied, the reply rate and meetings booked',
		guidance: 'Replied counts the replies recorded on the Pipeline with record_approach_reply; only emails that carry a round or a version are counted.',
		inputSchema: objectSchema({}),
		run: async (caller) => describeTestResults(await readTestResults(caller.supabase))
	}
];

async function labelTest(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const companyNumber = normaliseCompanyNumber(readText(input, 'companyNumber'));
	const notANumber = validateCompanyNumber(companyNumber);
	if (notANumber !== null) return notANumber;
	const label = readTestLabelSent(input);
	if (typeof label === 'string') return label;
	const labelled = await labelApproachTest(caller.supabase, companyNumber, label);
	return typeof labelled === 'string' ? labelled : labelled.said;
}
