import { ruleSources } from './ruleSources';

export const selfAssessmentPenaltyRules = {
	lateFiling: 100,
	dailyAfterThreeMonths: 10,
	mostInDailyPenalties: 900,
	sixMonthsLate: 300,
	shareOfTaxDueWhenLate: 0.05,
	sourceUrl: ruleSources.selfAssessmentPenalties
};

export const refundClaimRules = {
	yearsToClaim: 4,
	sourceUrl: ruleSources.selfAssessmentCorrections
};

export const makingTaxDigitalPenaltyRules = {
	pointsBeforePenalty: 4,
	penalty: 200,
	sourceUrl: ruleSources.makingTaxDigitalPenalties
};

/** The late payment penalties the prototype quoted for Making Tax Digital, shown with a note until they are checked. */
export const makingTaxDigitalLatePaymentRules = {
	firstShare: 0.03,
	firstAfterDays: 15,
	secondShare: 0.03,
	secondAfterDays: 30,
	yearlyRateAfterThat: 0.1,
	isStillToVerify: true,
	sourceUrl: ruleSources.makingTaxDigitalPenalties
};
