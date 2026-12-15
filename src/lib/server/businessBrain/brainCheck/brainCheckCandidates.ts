import { doubledPages } from './doubledPages';
import { faultyPages } from './pageFaults';
import type { BrainCheckCandidate } from '$lib/data/brainCheck';
import type { BrainCheckHeld } from './brainCheckHeld';

/** What may be wrong across every page of a brain, the near-duplicates first, for the person and their Claude to settle. */
export function brainCheckCandidates(held: BrainCheckHeld): BrainCheckCandidate[] {
	return [...doubledPages(held), ...faultyPages(held)];
}
