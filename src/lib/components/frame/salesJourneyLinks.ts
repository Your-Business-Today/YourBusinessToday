import { countAtStep, salesJourneySteps, startingStepOf, type SalesJourneyCounts, type SalesJourneyStep } from '$lib/data/salesJourney';
import { salesTools, type SalesTool } from '$lib/data/salesTools';
import type { FrameLink, FrameStepMark } from './frameGroups';
import type { LineIconKind } from '$lib/components/site/lineIcons';

const salesGroup = 'sales';

const stepIcons: Record<number, LineIconKind> = { 1: 'listChecks', 2: 'mail', 3: 'messagesSquare', 4: 'target', 5: 'building' };

const toolIcons: Record<string, LineIconKind> = {
	'/clients/scoreboard': 'chartColumn',
	'/clients/patches': 'globe',
	'/clients/feed': 'newspaper',
	'/people': 'users',
	'/leaderboard': 'trophy'
};

const fallbackIcon: LineIconKind = 'compass';

/**
 * The Sales folder's links: the journey's steps in order, numbered, each with its count and the step that needs a
 * person marked as the place to start, then the tools below them. With no counts read, the steps show no count.
 */
export function salesJourneyFrameLinks(counts: SalesJourneyCounts | null): FrameLink[] {
	const startingStep = counts === null ? null : startingStepOf(counts);
	const stepLinks = salesJourneySteps.map((step) => stepLinkOf(step, counts, step === startingStep));
	return [...stepLinks, ...salesTools.map(toolLinkOf)];
}

/** Every sales page the side bar can list, steps and tools, so each heads its page even where the folder is not shown. */
export const everySalesFrameLink: FrameLink[] = salesJourneyFrameLinks(null);

function stepLinkOf(step: SalesJourneyStep, counts: SalesJourneyCounts | null, isStartHere: boolean): FrameLink {
	const { href, label, number } = step;
	const count = counts === null ? null : countAtStep(step, counts);
	const mark: FrameStepMark = { number, count, isStartHere };
	return { href, label, icon: stepIcons[number] ?? fallbackIcon, group: salesGroup, step: mark };
}

function toolLinkOf({ href, label }: SalesTool): FrameLink {
	return { href, label, icon: toolIcons[href] ?? fallbackIcon, group: salesGroup, isTool: true };
}
