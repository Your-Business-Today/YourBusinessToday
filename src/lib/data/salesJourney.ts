import { clientsLink, leadsLink, type NavigationLink } from '$lib/components/site/siteNavigation';

/** How many sit at each step of the sales journey, as the step's own page counts them. */
export type SalesJourneyCounts = {
	pickedCount: number;
	awaitingReviewCount: number;
	sentCount: number;
	openLeadCount: number;
	clientCount: number;
};

type CountName = keyof SalesJourneyCounts;

/**
 * One step a sale moves through, in order: its number, its page, what it holds, the count shown beside it,
 * and the count that means a person is needed there, when the step has one.
 */
export type SalesJourneyStep = NavigationLink & {
	number: number;
	purpose: string;
	countName: CountName;
	waitingCountName: CountName | null;
};

/** The sales journey, in the order a sale moves. A later step of the pipeline is added here when it is built. */
export const salesJourneySteps: SalesJourneyStep[] = [
	{
		number: 1,
		href: '/clients/picked',
		label: 'Picked firms',
		purpose: 'Every firm YBT has picked to approach, in any trade, with the email found for each.',
		countName: 'pickedCount',
		waitingCountName: null
	},
	{
		number: 2,
		href: '/clients/approaches',
		label: 'Approaches to review',
		purpose: 'The batch of approaches drafted for those firms, to approve and send, and the switch for sending by itself.',
		countName: 'awaitingReviewCount',
		waitingCountName: 'awaitingReviewCount'
	},
	{
		number: 3,
		href: '/clients/outbox',
		label: 'Outbox',
		purpose: 'Every approach email that has gone, who it went to, when, and whether the firm has replied.',
		countName: 'sentCount',
		waitingCountName: null
	},
	{
		number: 4,
		href: leadsLink.href,
		label: leadsLink.label,
		purpose: 'Everyone we hope to work for, until they sign.',
		countName: 'openLeadCount',
		waitingCountName: null
	},
	{
		number: 5,
		href: clientsLink.href,
		label: clientsLink.label,
		purpose: 'Everyone who has signed, and works with us now or has before.',
		countName: 'clientCount',
		waitingCountName: null
	}
];

/** The count a step shows beside it. */
export function countAtStep(step: SalesJourneyStep, counts: SalesJourneyCounts): number {
	return counts[step.countName];
}

/** The earliest step with something waiting for a person, which is where to start; none when nothing waits. */
export function startingStepOf(counts: SalesJourneyCounts): SalesJourneyStep | null {
	return salesJourneySteps.find((step) => isWaitingOnAPerson(step, counts)) ?? null;
}

function isWaitingOnAPerson(step: SalesJourneyStep, counts: SalesJourneyCounts): boolean {
	const { waitingCountName } = step;
	if (waitingCountName === null) return false;
	return counts[waitingCountName] > 0;
}

/** What a step is called with its number, as the nav and the Prospecting page both write it. */
export function numberedStepTitle(step: SalesJourneyStep): string {
	return `${step.number} ${step.label}`;
}
