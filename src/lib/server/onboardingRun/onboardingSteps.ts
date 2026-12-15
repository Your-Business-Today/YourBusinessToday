import type { OrganisationConnector } from '$lib/data/organisationConnectors';

/** The steps of onboarding a business, in the order they are taken. */
export const onboardingStep = {
	firstTerms: 'firstTerms',
	connectors: 'connectors',
	domain: 'domain',
	beforeMap: 'beforeMap',
	aiFirstMap: 'aiFirstMap',
	brainCheck: 'brainCheck'
} as const;

export type OnboardingStep = (typeof onboardingStep)[keyof typeof onboardingStep];

/** Where a business stands: what holds its own material back, the connectors found, and what is filed. */
export type OnboardingStanding = {
	firstTermsRefusal: string | null;
	connectors: OrganisationConnector[];
	hasDomain: boolean;
	hasBeforeMap: boolean;
	hasAiFirstMap: boolean;
	openCheckCandidateCount: number;
};

const everyStep: OnboardingStep[] = Object.values(onboardingStep);

/** Whether each step is done, as the standing shows it. */
const isDone: Record<OnboardingStep, (standing: OnboardingStanding) => boolean> = {
	firstTerms: (standing) => standing.firstTermsRefusal === null,
	connectors: ({ connectors }) => connectors.length > 0,
	domain: (standing) => standing.hasDomain,
	beforeMap: (standing) => standing.hasBeforeMap,
	aiFirstMap: (standing) => standing.hasAiFirstMap,
	brainCheck: (standing) => standing.openCheckCandidateCount === 0
};

/** The steps still to take, in order; the first is the next step. */
export function stepsLeft(standing: OnboardingStanding): OnboardingStep[] {
	return everyStep.filter((step) => !isDone[step](standing));
}

/** The steps already taken, in order. */
export function stepsDone(standing: OnboardingStanding): OnboardingStep[] {
	return everyStep.filter((step) => isDone[step](standing));
}
