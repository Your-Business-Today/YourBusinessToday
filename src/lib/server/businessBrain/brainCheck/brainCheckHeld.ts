import type { BrainCheckCandidate, BrainCheckKind, BrainCheckPage } from '$lib/data/brainCheck';

/** A page in use as the brain check reads it. */
export type CheckedPage = {
	pageId: string;
	title: string;
	slug: string;
	body: string;
	hasSource: boolean;
	wasTold: boolean;
	lastCheckedOn: string | null;
	updatedAt: string;
};

/** What the brain check reads: every page in use, the candidates a person kept as they are, and the day it is read. */
export type BrainCheckHeld = { pages: CheckedPage[]; kept: Set<string>; today: Date };

/** How a kept candidate is remembered: the page and the kind it was kept against. */
export function keptKeyOf(pageId: string, kind: BrainCheckKind): string {
	return `${pageId}:${kind}`;
}

/** The pages nobody has kept as they are against this kind of candidate. */
export function pagesOpenTo({ pages, kept }: BrainCheckHeld, kind: BrainCheckKind): CheckedPage[] {
	return pages.filter((page) => !kept.has(keptKeyOf(page.pageId, kind)));
}

/** A candidate of its kind, naming the pages to read whole before settling it. */
export function candidateOf(kind: BrainCheckKind, finding: string, pages: BrainCheckPage[]): BrainCheckCandidate {
	return { kind, finding, pages: pages.map(({ pageId, title }) => ({ pageId, title })) };
}
