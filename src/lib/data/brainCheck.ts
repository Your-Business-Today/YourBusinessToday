/** What may be wrong with a page of a brain, in the order the brain check lists them. */
export const brainCheckKind = {
	nearDuplicate: 'near_duplicate',
	noSource: 'no_source',
	toldNeverVerified: 'told_never_verified',
	stale: 'stale',
	thin: 'thin',
	oversized: 'oversized'
} as const;

export type BrainCheckKind = (typeof brainCheckKind)[keyof typeof brainCheckKind];

export const everyBrainCheckKind: BrainCheckKind[] = Object.values(brainCheckKind);

export function isBrainCheckKind(candidate: string): candidate is BrainCheckKind {
	return everyBrainCheckKind.some((kind) => kind === candidate);
}

/** A page a candidate names, to be read whole before it is judged. */
export type BrainCheckPage = { pageId: string; title: string };

/** Something the site found in a brain that may be a fault, for the person and their Claude to settle, with the pages it names. */
export type BrainCheckCandidate = { kind: BrainCheckKind; finding: string; pages: BrainCheckPage[] };

/** Each kind of candidate as the brain check names it. */
export const brainCheckKindNames: Record<BrainCheckKind, string> = {
	near_duplicate: 'Near-duplicate',
	no_source: 'No source',
	told_never_verified: 'Told and never verified',
	stale: 'Stale',
	thin: 'Thin page',
	oversized: 'Oversized page'
};

/** How the brain check judges and lists, and what the columns of 0463 hold. */
export const brainCheckLimits = {
	shortestBody: 120,
	longestBody: 12000,
	daysUntilStale: 180,
	mostCandidatesListed: 40,
	longestKeepReason: 500
} as const;

/** What both doors say when a candidate is kept as it is. */
export const brainCheckWords = {
	kept: 'Kept as it is. The check no longer lists it.',
	noSuchPage: 'The organisation has no page in use by that id.',
	unknownKind: `The kind is one of ${everyBrainCheckKind.join(', ')}.`
} as const;
