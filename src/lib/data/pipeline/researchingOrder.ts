import { researchTopicOrder } from '../prospectResearch/researchTopics';
import type { PipelineFacts } from './pipelineFacts';

/**
 * The fit at which a researched firm with no email is worth a person finding one by hand. James, 7 Dec 2026, on
 * James Lewis Ltd (£5.2m cash, one owner, no email on its own pages): "add a way to add green flags".
 */
export const fitWorthFindingAnEmail = 4;

const noFitYet = 0;

function fitOf(facts: PipelineFacts): number {
	return facts.fit ?? noFitYet;
}

/** Researching, the best fit first; firms of the same fit, or none yet, keep the order they came in. */
export function inFitOrder(firms: PipelineFacts[]): PipelineFacts[] {
	return [...firms].sort((first, second) => fitOf(second) - fitOf(first));
}

/** Whether a firm is researched, has no email kept and fits well enough for a person to find its email by hand. */
export function needsEmailFoundByHand(facts: PipelineFacts): boolean {
	const isResearched = facts.findingCount >= researchTopicOrder.length;
	return isResearched && !facts.hasEmail && facts.approachState === null && fitOf(facts) >= fitWorthFindingAnEmail;
}
