import { mapStage } from '$lib/data/workflowMap/workflowMap';
import { mapDrawingRules } from '$lib/data/workflowMap/workflowMapMethod';
import { sourceKind } from '$lib/data/sourceKind';
import { bulletedList } from './bulletedList';
import type { FirstTermsHold } from '$lib/server/leadFirstTerms/firstTermsHold';

/** The two runs that draft from what a lead told us and what is public until it accepts the first terms. */
export const runsBeforeFirstTerms = { workflowMap: 'workflowMap', domain: 'domain' } as const;

export type RunBeforeFirstTerms = (typeof runsBeforeFirstTerms)[keyof typeof runsBeforeFirstTerms];

/** A lead's organisation held back by the first terms, what it told us on its answers page, and the run asked for. */
export type BeforeFirstTermsStanding = {
	organisation: { id: string; name: string };
	hold: FirstTermsHold;
	toldAnswers: string[];
	run: RunBeforeFirstTerms;
};

const runTitles: Record<RunBeforeFirstTerms, string> = { workflowMap: 'Workflow map run', domain: 'Domain run' };

const nothingOfTheirs =
	'so this run reads nothing of its own systems: no connector of theirs, no mail, file, spreadsheet or calendar. ' +
	'It drafts from what they told us and what is public, and everything it files says which.';

const silenceLeftOut = 'Draw only what the answers and the pages say. Where they are silent, leave it out rather than guess: what is missing becomes the questions for the first call.';

/** The walk a lead's account lead follows before the first terms: draft, file as told and public, and give the gaps. */
export function describeRunBeforeFirstTerms(standing: BeforeFirstTermsStanding): string {
	const { organisation, run } = standing;
	const { company } = standing.hold;
	return [
		`**${runTitles[run]} for ${organisation.name}, before the first terms.** ${company.name} has not accepted Your Business Today's first terms, ${nothingOfTheirs}`,
		toldStep(standing),
		publicStep(organisation.id),
		...draftingSteps[run](organisation.id),
		`Once ${company.name} accepts the first terms, start this run again: it then reads their systems and puts the draft right.`
	].join('\n\n');
}

function toldStep({ toldAnswers }: BeforeFirstTermsStanding): string {
	const heading = `1. **What they told us** (file it as ${sourceKind.told}: said by them and checked against nothing yet).`;
	if (toldAnswers.length === 0) {
		return `${heading} They have not answered the pre-onboarding questions yet. What they said to the person you are with, on a call or in a reply, is told too: ask the person for it.`;
	}
	return bulletedList(`${heading} Their answers to the pre-onboarding questions:`, toldAnswers);
}

function publicStep(organisationId: string): string {
	return (
		`2. **What is public** (file it as ${sourceKind.public}). Read the research already kept in its brain with read_business_brain_index and read_business_brain_page, organisationId ${organisationId}, ` +
		'then their own website and their Companies House record, read only. Never a page behind a sign-in, and never social media.'
	);
}

const draftingSteps: Record<RunBeforeFirstTerms, (organisationId: string) => string[]> = {
	workflowMap: (organisationId) => [
		bulletedList(`3. **Draft the Before map from those alone.** ${silenceLeftOut}`, mapDrawingRules),
		`4. **Show the person the draft and file it only once they say yes:** file_workflow_map with organisationId ${organisationId}, stage ${mapStage.before} and sourceKind ${sourceKind.told}, or ${sourceKind.public} when nothing in it came from what they told us.`,
		'5. **Give the gap list.** file_workflow_map answers with the questions the map still leaves open: give them to the person, most important first, as the questions to ask on the first call.'
	],
	domain: (organisationId) => [
		`3. **Model the business from those alone.** ${silenceLeftOut}`,
		`4. **Show the person what each source teaches and file it only once they say yes:** file_business_brain_domain with organisationId ${organisationId}, one source a call, its sourceTitle naming it (such as "Pre-onboarding answers" or the page read) and its sourceKind ${sourceKind.told} or ${sourceKind.public}.`,
		`5. **Give the gap list.** read_business_brain_domain, organisationId ${organisationId}, ends with the questions the domain still leaves open: give them to the person, most important first, as the questions to ask on the first call.`
	]
};
