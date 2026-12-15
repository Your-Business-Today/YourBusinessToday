import { brainCheckKind, brainCheckLimits, type BrainCheckCandidate, type BrainCheckKind } from '$lib/data/brainCheck';
import { candidateOf, pagesOpenTo, type BrainCheckHeld, type CheckedPage } from './brainCheckHeld';

const millisecondsInADay = 86_400_000;

type PageFault = { kind: BrainCheckKind; isFound: (page: CheckedPage, today: Date) => boolean; findingOf: (title: string) => string };

/** The faults one page can show by itself, in the order the check lists them. */
const pageFaults: PageFault[] = [
	{
		kind: brainCheckKind.noSource,
		isFound: (page) => !page.hasSource,
		findingOf: (title) => `"${title}" names no source, so nobody can tell where it came from.`
	},
	{
		kind: brainCheckKind.toldNeverVerified,
		isFound: (page) => page.wasTold && page.lastCheckedOn === null,
		findingOf: (title) => `"${title}" was told to a Claude, its source says nowhere it can be read, and nobody has checked it since.`
	},
	{
		kind: brainCheckKind.stale,
		isFound: (page, today) => daysSinceLooked(page, today) > brainCheckLimits.daysUntilStale,
		findingOf: (title) => `"${title}" has not been revised or checked in over ${brainCheckLimits.daysUntilStale} days. Is it still true?`
	},
	{
		kind: brainCheckKind.thin,
		isFound: (page) => page.body.trim().length < brainCheckLimits.shortestBody,
		findingOf: (title) => `"${title}" says less than a line or two. Is there more to say, or is it not a page of its own?`
	},
	{
		kind: brainCheckKind.oversized,
		isFound: (page) => page.body.length > brainCheckLimits.longestBody,
		findingOf: (title) => `"${title}" runs past ${brainCheckLimits.longestBody} characters. Does it hold more than one subject?`
	}
];

/** Every page that shows a fault by itself, one candidate for each fault it shows. */
export function faultyPages(held: BrainCheckHeld): BrainCheckCandidate[] {
	return pageFaults.flatMap((fault) => {
		const found = pagesOpenTo(held, fault.kind).filter((page) => fault.isFound(page, held.today));
		return found.map((page) => candidateOf(fault.kind, fault.findingOf(page.title), [page]));
	});
}

function daysSinceLooked({ lastCheckedOn, updatedAt }: CheckedPage, today: Date): number {
	const lookedAt = [lastCheckedOn, updatedAt].filter((day) => day !== null).map((day) => new Date(day).getTime());
	return (today.getTime() - Math.max(...lookedAt)) / millisecondsInADay;
}
