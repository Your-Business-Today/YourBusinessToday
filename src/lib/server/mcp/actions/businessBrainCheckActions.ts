import { brainCheckLimits, everyBrainCheckKind } from '$lib/data/brainCheck';
import { organisationField } from './businessBrainSchemas';
import { keepBrainCheckCandidate, startBrainCheck } from './businessBrainCheckRuns';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';

const businessBrainModule = 'business_brain';

const startGuidance =
	'Run it when the person asks to check the brain, or after a run of filing. It changes nothing: follow the walk it answers with, ' +
	'settle each candidate on the person’s yes, and run it again until it finds nothing.';

const keepGuidance =
	'Run it only when the person has seen the candidate and says the page is right as it is, giving their reason in their words. ' +
	'It changes no page: the check stops listing that page for that kind. For a near-duplicate, give the first page the candidate names.';

export const businessBrainCheckActions: McpAction[] = [
	moduleAction(businessBrainModule, {
		name: 'start_business_brain_check',
		area: 'business_brain',
		audience: 'everyone',
		isWrite: false,
		summary:
			"start a check of every page of an organisation's Your Business Brain: the candidates the site finds (near-duplicates, pages with no source, told and never verified, stale, thin and oversized pages) and the walk to revise, fold, retire or keep each on the person's yes",
		guidance: startGuidance,
		inputSchema: objectSchema({ organisationId: organisationField }, ['organisationId']),
		run: startBrainCheck
	}),
	moduleAction(businessBrainModule, {
		name: 'keep_business_brain_check_candidate',
		area: 'business_brain',
		audience: 'everyone',
		isWrite: true,
		summary: "keep a page of an organisation's Your Business Brain as it is against one kind of brain check candidate, with the person's reason",
		guidance: keepGuidance,
		inputSchema: objectSchema(
			{
				organisationId: organisationField,
				pageId: textField('The page the candidate names, by the pageId start_business_brain_check gives'),
				kind: textField(`The kind of candidate, as start_business_brain_check names it: ${everyBrainCheckKind.join(', ')}`),
				reason: textField(`Why the person keeps it as it is, at most ${brainCheckLimits.longestKeepReason} characters`)
			},
			['organisationId', 'pageId', 'kind', 'reason']
		),
		run: keepBrainCheckCandidate
	})
];
