import { countAtStep, salesJourneySteps, startingStepOf, type SalesJourneyCounts, type SalesJourneyStep } from '$lib/data/salesJourney';
import { salesSkillsPath, salesTools, territoriesPath, type SalesTool } from '$lib/data/salesTools';
import { scoreboardPath } from '$lib/data/salesScoreboard/scoreboardWeekWords';
import type { FrameLink, FrameStepMark } from './frameGroups';
import type { LineIconKind } from '$lib/components/site/lineIcons';

const salesGroup = 'sales';

const stepIcons: Record<number, LineIconKind> = { 1: 'listChecks', 2: 'target', 3: 'building' };

const toolIcons: Record<string, LineIconKind> = { [scoreboardPath]: 'chartColumn', [territoriesPath]: 'globe', [salesSkillsPath]: 'bookOpen' };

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
