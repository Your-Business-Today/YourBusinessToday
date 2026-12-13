import { makingTaxDigitalLatePaymentRules, selfAssessmentPenaltyRules } from '$lib/data/taxCalculator/penaltyRules';
import { formatPounds, formatRate } from '../tradeReadyFormatting';
import type { MissedDeadlineFigures } from '../wording/keyDatesWordingType';

/** The penalty figures for a missed return or payment, formatted for the wording to read. */
export function missedDeadlineFigures(): MissedDeadlineFigures {
	const { lateFiling, dailyAfterThreeMonths, mostInDailyPenalties, sixMonthsLate, shareOfTaxDueWhenLate } = selfAssessmentPenaltyRules;
	const { firstShare, firstAfterDays, secondShare, secondAfterDays, yearlyRateAfterThat } = makingTaxDigitalLatePaymentRules;
	return {
		lateFiling: formatPounds(lateFiling),
		daily: formatPounds(dailyAfterThreeMonths),
		mostInDaily: formatPounds(mostInDailyPenalties),
		sixMonthsLate: formatPounds(sixMonthsLate),
		shareOfTax: formatRate(shareOfTaxDueWhenLate),
		firstShare: formatRate(firstShare),
		firstAfterDays,
		secondShare: formatRate(secondShare),
		secondAfterDays,
		yearlyRate: formatRate(yearlyRateAfterThat)
	};
}
