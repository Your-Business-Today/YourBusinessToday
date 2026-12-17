import { reviewFields, reviewLimits, reviewRefusals, type ReviewGiven } from './businessProfileReview';

function readRating(given: unknown): number | null {
	const isNumberOrWords = typeof given === 'number' || (typeof given === 'string' && given.trim() !== '');
	if (!isNumberOrWords) return null;
	const stars = Number(given);
	const isWithinLimits = Number.isInteger(stars) && stars >= reviewLimits.fewestStars && stars <= reviewLimits.mostStars;
	return isWithinLimits ? stars : null;
}

function wordsRefusal(words: string): string | null {
	if (words === '') return reviewRefusals.wordsMissing;
	return words.length > reviewLimits.longestWords ? reviewRefusals.wordsTooLong : null;
}

/** The review checked against its columns, or the sentence saying which part does not fit. Nothing is cut or rounded. */
export function validateBusinessProfileReview(given: Record<string, unknown>): ReviewGiven | string {
	const rating = readRating(given[reviewFields.rating]);
	const wordsGiven = given[reviewFields.words];
	const words = typeof wordsGiven === 'string' ? wordsGiven.trim() : '';
	if (rating === null) return reviewRefusals.ratingOutOfRange;
	return wordsRefusal(words) ?? { rating, words };
}
