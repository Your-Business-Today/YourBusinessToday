import { fitRange, trendLabels, type Trend } from './summaryRules';

/**
 * One picked firm summed up in the same points as every other, so the firms at Ready to send can be set side by side
 * and ranked (James, 5 Dec 2026: "there are some consistent data points which will help with the ranking").
 */
export type ProspectSummary = {
	kindOfBusiness: string;
	decisionMaker: string;
	automateFirst: string;
	cashTrend: Trend;
	staffTrend: Trend;
	fit: number;
	fitReason: string;
	recordedAt: string;
};

/** One point of a summary as the card lists it. */
export type SummaryPoint = { label: string; value: string };

/** "Fit 4 of 5", as a row and a card both say it. */
export function describeFit(fit: number): string {
	return `Fit ${fit} of ${fitRange.strongest}`;
}

/** The summary's points in the order the card and a Claude read them. */
export function summaryPointsOf(summary: ProspectSummary): SummaryPoint[] {
	return [
		{ label: 'Kind of business', value: summary.kindOfBusiness },
		{ label: 'Who decides', value: summary.decisionMaker },
		{ label: 'Automate first', value: summary.automateFirst },
		{ label: 'Cash is', value: trendLabels[summary.cashTrend] },
		{ label: 'Staff count is', value: trendLabels[summary.staffTrend] },
		{ label: describeFit(summary.fit), value: summary.fitReason }
	];
}

/** The summary as a Claude reads it, or that there is none yet and how to keep one. */
export function describeSummary(summary: ProspectSummary | null): string {
	if (summary === null) return 'Its summary: not kept yet. Keep one with save_prospect_summary once its five findings are kept.';
	return ['Its summary:', ...summaryPointsOf(summary).map(({ label, value }) => `- ${label}: ${value}`)].join('\n');
}
