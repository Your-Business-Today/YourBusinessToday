/** What a reviewer says about a business: the stars and the words. */
export type ReviewGiven = { rating: number; words: string };

/** One person's review of one organisation's business profile. */
export type BusinessProfileReview = ReviewGiven & {
	id: string;
	organisationId: string;
	reviewerAccountId: string;
	reviewerName: string;
	writtenAt: string;
};

/** How a profile's reviews add up: the average stars, to one place, and how many reviews there are. */
export type ReviewSummary = { averageRating: number | null; reviewCount: number };

export const reviewLimits = {
	fewestStars: 1,
	mostStars: 5,
	longestWords: 2000,
	longestReviewerName: 320
} as const;

export const reviewFields = { organisationId: 'organisationId', rating: 'rating', words: 'words' } as const;

export const reviewRefusals = {
	ratingOutOfRange: `The rating is a whole number of stars from ${reviewLimits.fewestStars} to ${reviewLimits.mostStars}.`,
	wordsMissing: 'Say something about the work: the review needs words as well as stars.',
	wordsTooLong: `A review is at most ${reviewLimits.longestWords} characters.`,
	ownOrganisation: 'People on an organisation cannot review its own profile.',
	notPublished: 'Only a published business profile can be reviewed.'
} as const;
