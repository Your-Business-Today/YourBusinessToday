import { ruleSources } from './ruleSources';

export const selfAssessmentPenaltyRules = {
	lateFiling: 100,
	dailyAfterThreeMonths: 10,
	mostInDailyPenalties: 900,
	sixMonthsLate: 300,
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
