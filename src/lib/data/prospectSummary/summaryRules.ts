/** Where a figure on a firm's accounts is heading, year on year, as far as its filed accounts say. */
export const trends = { rising: 'rising', steady: 'steady', falling: 'falling', notKnown: 'not_known' } as const;

export type Trend = (typeof trends)[keyof typeof trends];

export const trendOrder: Trend[] = Object.values(trends);

export const trendLabels: Record<Trend, string> = {
	[trends.rising]: 'Rising',
	[trends.steady]: 'Steady',
	[trends.falling]: 'Falling',
	[trends.notKnown]: 'Trend not known'
};

export function isTrend(value: string): value is Trend {
	return (trendOrder as string[]).includes(value);
}

/** How well a firm fits what we sell, from the weakest to the strongest. */
export const fitRange = { weakest: 1, strongest: 5 } as const;

/** What each end of the fit means, as the doctrine and the page both say it. */
export const fitMeaning =
	`${fitRange.strongest} is a business that runs on a lot of admin, data and people, has the money to act and a named owner who decides; ` +
	`${fitRange.weakest} has little to automate, no money to spare or nobody to write to`;

export function isFit(value: number): boolean {
	return Number.isInteger(value) && value >= fitRange.weakest && value <= fitRange.strongest;
}

/** The column limits of prospect_summaries (0318), stated once for the door, the connector and the migration. */
export const summaryLimits = { longestKindOfBusiness: 80, longestDecisionMaker: 160, longestAutomateFirst: 240, longestFitReason: 400 } as const;
