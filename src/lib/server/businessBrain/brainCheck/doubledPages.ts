import { brainCheckKind, type BrainCheckCandidate } from '$lib/data/brainCheck';
import { candidateOf, pagesOpenTo, type BrainCheckHeld, type CheckedPage } from './brainCheckHeld';
import { comparedWordingOf } from '../domainCheck/comparedWording';

const nothingCompared = '';

/** Pages whose titles differ only by number, word order or a joining word, such as "Quote" and "Quotes". */
export function doubledPages(held: BrainCheckHeld): BrainCheckCandidate[] {
	const compared = pagesOpenTo(held, brainCheckKind.nearDuplicate);
	const groups = [...pagesByWording(compared).values()].filter((group) => group.length > 1);
	return groups.map((group) => {
		const titles = group.map((page) => `"${page.title}"`).join(' and ');
		return candidateOf(brainCheckKind.nearDuplicate, `${titles} differ only by number, word order or a joining word: one subject, or two?`, group);
	});
}

function pagesByWording(pages: CheckedPage[]): Map<string, CheckedPage[]> {
	const byWording = new Map<string, CheckedPage[]>();
	const worded = pages.map((page) => ({ page, wording: comparedWordingOf(page.title) })).filter(({ wording }) => wording !== nothingCompared);
	for (const { page, wording } of worded) {
		const sameWording = byWording.get(wording) ?? [];
		byWording.set(wording, [...sameWording, page]);
	}
	return byWording;
}
