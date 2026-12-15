import { brainCheckKind, type BrainCheckCandidate } from '$lib/data/brainCheck';
import { candidateOf, pagesOpenTo, type BrainCheckHeld, type CheckedPage } from './brainCheckHeld';
import { comparedWordingOf } from '../domainCheck/comparedWording';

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
	for (const page of pages) {
		const wording = comparedWordingOf(page.title);
		if (wording.length > 0) byWording.set(wording, [...(byWording.get(wording) ?? []), page]);
	}
	return byWording;
}
