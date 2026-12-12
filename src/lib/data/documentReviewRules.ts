/** The limits a contract review keeps, stated once: the migration (0355), the connector and the page read them here. */
export const documentReviewLimits = {
	longestSummary: 4000,
	mostClauses: 200,
	longestClauseReference: 200,
	longestClauseText: 4000,
	longestFinding: 4000,
	longestAskFor: 2000
} as const;

/** How a clause stands against the company's own positions: fine to sign, worth negotiating, or not to be signed as written. */
export const clauseRatings = { acceptable: 'acceptable', negotiate: 'negotiate', unacceptable: 'unacceptable' } as const;

export type ClauseRating = (typeof clauseRatings)[keyof typeof clauseRatings];

export const everyClauseRating: ClauseRating[] = Object.values(clauseRatings);

/** How each rating is said, on the page and through the connector alike. */
export const clauseRatingWords: Record<ClauseRating, string> = {
	acceptable: 'Acceptable',
	negotiate: 'Negotiate',
	unacceptable: 'Not acceptable as written'
};
