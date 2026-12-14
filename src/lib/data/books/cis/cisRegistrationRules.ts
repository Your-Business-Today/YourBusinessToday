import { sharedConstructionIndustryScheme } from '$lib/data/taxCalculator/constructionRules';

/** The deduction statuses HMRC gives a subcontractor on verification (migration 0450 holds the same list). */
export const cisDeductionStatuses = ['gross', 'net', 'unmatched'] as const;
export type CisDeductionStatus = (typeof cisDeductionStatuses)[number];

const { registeredRate, unregisteredRate } = sharedConstructionIndustryScheme;

/** The share of the labour taken off at each status: none when paid gross, the registered rate, or the higher rate. */
export const cisDeductionRates: Record<CisDeductionStatus, number> = { gross: 0, net: registeredRate, unmatched: unregisteredRate };

export const cisDeductionStatusLabels: Record<CisDeductionStatus, string> = {
	gross: 'Gross, 0%',
	net: 'Net, 20%',
	unmatched: 'Unmatched, 30%'
};

/** The shapes HMRC writes them in, as the form's patterns take them (migration 0450 holds the same patterns). */
export const cisPatternSources = {
	uniqueTaxpayerReference: '^[0-9]{10}$',
	verificationNumber: '^V[0-9]{10}[A-Z]{0,2}$'
} as const;

export const cisPatterns = {
	uniqueTaxpayerReference: new RegExp(cisPatternSources.uniqueTaxpayerReference),
	verificationNumber: new RegExp(cisPatternSources.verificationNumber)
} as const;

export const cisRefusals = {
	referenceNotTenDigits: 'uniqueTaxpayerReference is the 10 digits of the subcontractor’s UTR, with no spaces.',
	verificationNumberMisshapen: 'verificationNumber is V and 10 digits, with one or two letters after for an unmatched subcontractor, such as V1234567890 or V1234567890AB.',
	statusNotKnown: `deductionStatus is one of ${cisDeductionStatuses.join(', ')}.`,
	verifiedInTheFuture: 'verifiedOn is the day HMRC verified the subcontractor, so it cannot be later than today.'
} as const;

export function isCisDeductionStatus(status: string): status is CisDeductionStatus {
	return (cisDeductionStatuses as readonly string[]).includes(status);
}
