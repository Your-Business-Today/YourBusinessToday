import { domainRunActionName } from './domainRunActionName';
import { recordConnectorsActionName } from './onboardingRunActionName';
import { workflowMapRunActionName } from './workflowMapRunActionName';
import { onboardingStep, stepsDone, stepsLeft, type OnboardingStanding, type OnboardingStep } from '$lib/server/onboardingRun/onboardingSteps';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

const brainCheckActionName = 'start_business_brain_check';

const stepNames: Record<OnboardingStep, string> = {
	firstTerms: 'First terms accepted',
	connectors: 'Connectors found',
	domain: 'Domain set',
	beforeMap: 'Before map filed',
	aiFirstMap: 'AI-first map filed',
	brainCheck: 'Brain check clear'
};

type RunPlace = { organisation: Organisation; standing: OnboardingStanding };

/** What each step asks of the person's Claude: the run it hands out, never the run restated. */
const nextStepWords: Record<OnboardingStep, (place: RunPlace) => string> = {
	firstTerms: ({ organisation, standing }) =>
		`${standing.firstTermsRefusal} Until then, read nothing of its systems. A Before map can still be drafted from what the lead told us and what is public: call ${workflowMapRunActionName} with organisationId ${organisation.id} and follow what it answers.`,
	connectors: ({ organisation }) =>
		`Start a broad first conversation: ask what ${organisation.name} does, who does it and where its work is kept. List every connector switched on in this chat, read each read only, and say what it holds of the business in one sentence each, and which place the business names has no connector here. On the person's yes, record them with ${recordConnectorsActionName} (organisationId ${organisation.id}), then run this again.`,
	domain: ({ organisation }) => `Call ${domainRunActionName} with organisationId ${organisation.id} and follow what it answers, then run this again.`,
	beforeMap: ({ organisation }) => `Call ${workflowMapRunActionName} with organisationId ${organisation.id} and follow what it answers: it walks the Before map, the business as it is found. Then run this again.`,
	aiFirstMap: ({ organisation }) => `Call ${workflowMapRunActionName} with organisationId ${organisation.id} and follow what it answers: with the Before filed, it walks the AI-first map. Then run this again.`,
	brainCheck: ({ organisation, standing }) => `The brain check finds ${standing.openCheckCandidateCount} open. Call ${brainCheckActionName} with organisationId ${organisation.id} and settle each on the person's yes, then run this again.`
};

/** The onboarding run: where the business stands, and the one next step, handing out the run that takes it. */
export function describeOnboardingRun(place: RunPlace): string {
	const { organisation, standing } = place;
	const [nextStep] = stepsLeft(standing);
	const opening = `**Onboarding ${organisation.name}.** It changes nothing. Take the one next step below and no other, ask the person only for what is still missing, and write nothing to Your Business Today without their yes.`;
	return [opening, standingSection(standing), nextStepSection(place, nextStep)].join('\n\n');
}

function standingSection(standing: OnboardingStanding): string {
	const done = stepsDone(standing).map((step) => `- Done: ${stepNames[step]}${connectorsFound(step, standing)}`);
	const left = stepsLeft(standing).map((step) => `- To do: ${stepNames[step]}`);
	return ['Where it stands:', ...done, ...left].join('\n');
}

function connectorsFound(step: OnboardingStep, { connectors }: OnboardingStanding): string {
	if (step !== onboardingStep.connectors) return '';
	return ` (${connectors.map((connector) => `${connector.name}: ${connector.holds}`).join('; ')})`;
}

function nextStepSection(place: RunPlace, nextStep: OnboardingStep | undefined): string {
	if (nextStep === undefined) return '**Nothing is missing.** Every step is done. Say so, and offer to run any step again when the business changes.';
	return `**The next step: ${stepNames[nextStep]}.** ${nextStepWords[nextStep](place)}`;
}
