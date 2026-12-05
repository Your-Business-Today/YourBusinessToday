import { fitRange, isFit, isTrend, summaryLimits, trendOrder, type Trend } from '$lib/data/prospectSummary/summaryRules';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';

/** A firm's summary as a Claude sent it, before the firm is looked up. */
export type SummaryFields = {
	companyNumber: string;
	kindOfBusiness: string;
	decisionMaker: string;
	automateFirst: string;
	cashTrend: string;
	staffTrend: string;
	fit: unknown;
	fitReason: string;
};

/** The summary checked against its columns, the company number in its register form. */
export type SummarySeed = Omit<SummaryFields, 'cashTrend' | 'staffTrend' | 'fit'> & { cashTrend: Trend; staffTrend: Trend; fit: number };

const nothingKept = 'Nothing was kept.';

type TextLimit = [field: keyof SummaryFields & string, longest: number];

const textLimits: TextLimit[] = [
	['kindOfBusiness', summaryLimits.longestKindOfBusiness],
	['decisionMaker', summaryLimits.longestDecisionMaker],
	['automateFirst', summaryLimits.longestAutomateFirst],
	['fitReason', summaryLimits.longestFitReason]
];

/** The summary as sent; or the refusal naming the field and its limit. */
export function readSummary(fields: SummaryFields): SummarySeed | string {
	const companyNumber = normaliseCompanyNumber(fields.companyNumber);
	const refusal = validateCompanyNumber(companyNumber) ?? textRefusal(fields) ?? trendRefusal(fields);
	if (refusal !== null) return refusal;
	const { fit, cashTrend, staffTrend } = fields;
	const isFitInRange = typeof fit === 'number' && isFit(fit);
	if (!isFitInRange) return `fit is a whole number from ${fitRange.weakest} to ${fitRange.strongest}. ${nothingKept}`;
	return { ...fields, companyNumber, cashTrend: cashTrend as Trend, staffTrend: staffTrend as Trend, fit };
}

function textRefusal(fields: SummaryFields): string | null {
	const refusals = textLimits.map(([field, longest]) => oneTextRefusal(field, String(fields[field]), longest));
	return refusals.find((refusal) => refusal !== null) ?? null;
}

function oneTextRefusal(field: string, text: string, longest: number): string | null {
	if (text === '') return `${field} is needed. ${nothingKept}`;
	const isTooLong = text.length > longest;
	return isTooLong ? `${field} is ${text.length} characters; it holds at most ${longest}. ${nothingKept}` : null;
}

function trendRefusal({ cashTrend, staffTrend }: SummaryFields): string | null {
	const oneOf = `is one of ${trendOrder.join(', ')}. ${nothingKept}`;
	if (!isTrend(cashTrend)) return `cashTrend ${oneOf}`;
	if (!isTrend(staffTrend)) return `staffTrend ${oneOf}`;
	return null;
}
