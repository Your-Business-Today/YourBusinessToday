import type { DocumentReview } from './documentReview';

/** How a review says what it was read against: the positions it was measured by and the steps followed, or null when neither was kept. */
export function reviewBasisWords({ positionsUsed, reviewedWith }: DocumentReview): string | null {
	const positionCount = positionsUsed?.length ?? 0;
	const positionWords = positionCount === 1 ? 'Read against 1 position' : `Read against ${positionCount} positions`;
	if (positionsUsed === null && reviewedWith === null) return null;
	if (reviewedWith === null) return positionWords;
	return `${positionWords} · ${reviewedWith}`;
}
