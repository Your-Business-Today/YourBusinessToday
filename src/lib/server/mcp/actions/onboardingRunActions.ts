import { organisationConnectorLimits as limits } from '$lib/data/organisationConnectors';
import { isRefused } from '$lib/server/filing/filedText';
import { readOnboardingStanding } from '$lib/server/onboardingRun/readOnboardingStanding';
import { objectSchema, textField } from '../actionTypes';
import { contextOrganisation } from './contextOrganisation';
import { describeOnboardingRun } from './describeOnboardingRun';
import { onboardingRunActionName, recordConnectorsActionName } from './onboardingRunActionName';
import { organisationIdField } from './organisationDetailsFields';
import { recordConnectorsFound } from './recordConnectorsFound';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const connectorsField = {
	type: 'array',
	description: `The connectors found, at most ${limits.mostRecordedAtOnce}`,
	items: objectSchema(
		{
			name: textField(`The connector as the chat names it, such as Xero or SharePoint, at most ${limits.longestName} characters`),
			holds: textField(`What it holds of the business, in one sentence, at most ${limits.longestHolds} characters; never a person's details, an address or a key`)
		},
		['name', 'holds']
	)
};

export const onboardingRunActions: McpAction[] = [
	{
		name: onboardingRunActionName,
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: 'start the onboarding run of an organisation: where it stands on first terms, connectors, domain, Before map, AI-first map and brain check, and the one next step',
		guidance:
			'The one prompt starts here, and so does "onboard my business". It changes nothing: it reads where the business stands and answers with one next step, ' +
			'handing out the run that takes it. Take that step, then call it again; it asks only for what is still missing.',
		inputSchema: objectSchema({ organisationId: organisationIdField }, ['organisationId']),
		run: async (caller, input) => startOnboardingRun(caller, input)
	},
	{
		name: recordConnectorsActionName,
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: 'record the connectors your Claude found switched on for an organisation, each with what it holds of the business',
		guidance:
			'Run it on the person’s yes, after showing them the list. Give each connector once, by the name the chat gives it, with one sentence on what it holds. ' +
			'A connector recorded before keeps its row and takes the new sentence; none is removed.',
		inputSchema: objectSchema({ organisationId: organisationIdField, connectors: connectorsField }, ['organisationId', 'connectors']),
		run: async (caller, input) => recordConnectors(caller, input)
	}
];

async function startOnboardingRun(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await contextOrganisation(caller, input);
	if (typeof organisation === 'string') return organisation;
	const standing = await readOnboardingStanding(caller.supabase, organisation.id);
	return describeOnboardingRun({ organisation, standing });
}

async function recordConnectors(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await contextOrganisation(caller, input);
	if (typeof organisation === 'string') return organisation;
	const recorder = { organisationId: organisation.id, accountId: caller.accountId };
	const recordedCount = await recordConnectorsFound(caller.supabase, recorder, input.connectors);
	if (isRefused(recordedCount)) return recordedCount.refusal;
	return `Recorded ${recordedCount} for ${organisation.name}. Call ${onboardingRunActionName} again for the next step.`;
}
