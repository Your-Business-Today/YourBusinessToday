/** What has been counted over a piece of ground: the companies registered there, how many have had accounts read, how many were picked. */
export type CoverageCounts = { companyCount: number; accountsReadCount: number; pickedCount: number };

export const noCoverage: CoverageCounts = { companyCount: 0, accountsReadCount: 0, pickedCount: 0 };

const wholePercent = 100;

export function addCoverage(first: CoverageCounts, second: CoverageCounts): CoverageCounts {
	return {
		companyCount: first.companyCount + second.companyCount,
		accountsReadCount: first.accountsReadCount + second.accountsReadCount,
		pickedCount: first.pickedCount + second.pickedCount
	};
}

export function sumCoverage(counts: CoverageCounts[]): CoverageCounts {
	return counts.reduce(addCoverage, noCoverage);
}

/** The share of the companies whose accounts have been read, as a whole percentage; nothing of nothing is 0%. */
export function accountsReadPercent(counts: CoverageCounts): number {
	if (counts.companyCount === 0) return 0;
	return Math.round((counts.accountsReadCount / counts.companyCount) * wholePercent);
}
