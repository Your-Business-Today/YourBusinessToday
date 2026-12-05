import { describeLinkedFirms } from '$lib/data/prospectLinks/linkedFirm';
import { describeFindings } from '$lib/data/prospectResearch/describeResearch';
import { describeRoute } from './describeNetwork';
import { keepFinding } from '$lib/server/prospectResearch/keepFinding';
import { noSuchPickedFirm } from '$lib/data/pickedProspects/pickedProspectAnswer';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { objectSchema, readText, textField } from '../actionTypes';
import { readLinkedFirms } from '$lib/server/prospectLinks/readLinkedFirms';
import { readFindings } from '$lib/server/prospectResearch/findingWriter';
import { readPickedProspect } from '$lib/server/pickedProspects/readPickedProspects';
import { readWayIn } from '$lib/server/pickedProspects/readWayIn';
import { researchLimits, researchTopicLabels, researchTopicOrder, researchTopicSources } from '$lib/data/prospectResearch/researchTopics';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const companyNumberField = textField('The firm’s company number, as list_picked_prospects gives it');

const topicGuide = researchTopicOrder.map((topic) => `${topic} (${researchTopicLabels[topic]}): ${researchTopicSources[topic]}`).join('; ');

/** The five findings kept on a picked firm before anyone writes to it, read and written as the firm's page does. */
export const prospectResearchActions: McpAction[] = [
	{
		name: 'read_prospect_research',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'a picked firm’s five research findings, each with the page it came from, what is still to find, the warmest way in from the network kept, and the firms it is linked with as the same business',
		guidance: 'Read before writing to the firm: the approach is written from these findings and nothing else. Where it names linked companies, read each one’s research too: the one email is regarding them all.',
		inputSchema: objectSchema({ companyNumber: companyNumberField }, ['companyNumber']),
		run: async (caller, input) => readResearch(caller, input)
	},
	{
		name: 'save_prospect_finding',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'keep one of the five research findings on a picked firm, with the public page it was read on; saving again replaces it',
		guidance:
			`The five, each from its own page: ${topicGuide}. Say what was found in a sentence or two, specific to this firm, ` +
			'never general. A finding from a page behind a login (LinkedIn, X, Facebook, Instagram) is refused; when a topic has ' +
			'nothing to find, such as no news, say so and give the page searched.',
		inputSchema: objectSchema(
			{
				companyNumber: companyNumberField,
				topic: { type: 'string', enum: researchTopicOrder, description: 'Which of the five findings this is' },
				finding: textField(`What was found, at most ${researchLimits.longestFinding} characters`),
				sourceUrl: textField(`The public page it was read on, at most ${researchLimits.longestSourceUrl} characters`)
			},
			['companyNumber', 'topic', 'finding', 'sourceUrl']
		),
		run: async (caller, input) => saveFinding(caller, input)
	}
];

async function readResearch(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const companyNumber = normaliseCompanyNumber(readText(input, 'companyNumber'));
	const numberRefusal = validateCompanyNumber(companyNumber);
	if (numberRefusal !== null) return numberRefusal;
	const prospect = await readPickedProspect(caller.supabase, companyNumber);
	if (prospect === null) return noSuchPickedFirm;
	const firmName = prospect.name === '' ? companyNumber : prospect.name;
	const [findings, wayIn, linked] = await Promise.all([readFindings(caller.supabase, companyNumber), readWayIn(caller.supabase, prospect), readLinkedFirms(caller.supabase, companyNumber)]);
	return [describeFindings(firmName, findings), describeRoute(firmName, wayIn.route), describeLinkedFirms(linked)].join('\n');
}

async function saveFinding(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const fields = { companyNumber: readText(input, 'companyNumber'), topic: readText(input, 'topic'), finding: readText(input, 'finding'), sourceUrl: readText(input, 'sourceUrl') };
	const kept = await keepFinding(caller.supabase, fields, caller.accountId);
	if (typeof kept === 'string') return kept;
	return `Kept ${researchTopicLabels[kept.topic]} for ${kept.companyNumber}, from ${kept.sourceUrl}. read_prospect_research says what is still to find.`;
}
