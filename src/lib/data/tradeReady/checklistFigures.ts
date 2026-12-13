import { cisHelpline, selfAssessmentHelpline, taxReferenceWait } from '$lib/data/taxCalculator/hmrcHelplines';
import { makingTaxDigitalPenaltyRules, selfAssessmentPenaltyRules } from '$lib/data/taxCalculator/penaltyRules';
import { paymentsOnAccountRules } from '$lib/data/taxCalculator/sharedRules';
import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import { reverseChargeRules, vatRegistrationRules } from '$lib/data/taxCalculator/vatRules';
import { formatMiles, formatPencePerMile } from '$lib/data/taxCalculator/taxCalculatorFormatting';
import { makingTaxDigitalStages } from './makingTaxDigitalStages';
import { savingOnEachPoundOfCosts } from './stakeFigures';
import { formatPounds, formatRate, formatShortDate } from './tradeReadyFormatting';

export type ChecklistFigures = {
	registeredRate: string;
	unregisteredRate: string;
	statementDueDays: number;
	statementDueDay: number;
	taxReferenceWait: string;
	selfAssessmentHelpline: string;
	cisHelpline: string;
	grossTurnoverPerPerson: string;
	lateFilingPenalty: string;
	savingOnEveryHundredPounds: string;
	firstMilesRate: string;
	firstMiles: string;
	vatThreshold: string;
	vatDaysToRegister: number;
	reverseChargeWording: string;
	makingTaxDigitalPoints: number;
	makingTaxDigitalStarts: string[];
	makingTaxDigitalLowestThreshold: string;
	paymentsOnAccountSmallestBill: string;
	paymentsOnAccountShareCollected: string;
};

const hundredPounds = 100;
const lowestThreshold = Math.min(...makingTaxDigitalStages.map(({ qualifyingIncomeOver }) => qualifyingIncomeOver));

export function checklistFiguresFor(rules: TaxYearRules): ChecklistFigures {
	const { constructionIndustryScheme: scheme, grossPaymentStatus, mileage } = rules;
	return {
		registeredRate: formatRate(scheme.registeredRate),
		unregisteredRate: formatRate(scheme.unregisteredRate),
		statementDueDays: scheme.statementDueDaysAfterTaxMonth,
		statementDueDay: scheme.taxMonthEndsOnDay + scheme.statementDueDaysAfterTaxMonth,
		taxReferenceWait: taxReferenceWait.description,
		selfAssessmentHelpline: selfAssessmentHelpline.number,
		cisHelpline: cisHelpline.number,
		grossTurnoverPerPerson: formatPounds(grossPaymentStatus.turnoverPerPerson),
		lateFilingPenalty: formatPounds(selfAssessmentPenaltyRules.lateFiling),
		savingOnEveryHundredPounds: formatPounds(hundredPounds * savingOnEachPoundOfCosts(rules)),
		firstMilesRate: formatPencePerMile(mileage.carOrVanFirstMilesRate),
		firstMiles: formatMiles(mileage.carOrVanFirstMiles),
		vatThreshold: formatPounds(vatRegistrationRules.threshold),
		vatDaysToRegister: vatRegistrationRules.daysToRegister,
		reverseChargeWording: reverseChargeRules.invoiceWording,
		makingTaxDigitalPoints: makingTaxDigitalPenaltyRules.pointsBeforePenalty,
		makingTaxDigitalStarts: makingTaxDigitalStages.map(({ appliesFrom }) => formatShortDate(appliesFrom)),
		makingTaxDigitalLowestThreshold: formatPounds(lowestThreshold),
		paymentsOnAccountSmallestBill: formatPounds(paymentsOnAccountRules.smallestBillThatNeedsThem),
		paymentsOnAccountShareCollected: formatRate(paymentsOnAccountRules.shareCollectedAtSourceThatExempts)
	};
}
