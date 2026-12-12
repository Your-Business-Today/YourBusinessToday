/** The limits a company's contract positions keep, stated once: the migration (0356), the connector and the page read them here. */
export const contractPositionLimits = {
	mostPositions: 100,
	longestTopic: 200,
	longestStance: 4000,
	longestFallback: 2000,
	longestReviewedWith: 200
} as const;
