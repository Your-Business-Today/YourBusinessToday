import { roundToPence } from '$lib/data/books/money';
import { makingTaxDigitalPenaltyRules, selfAssessmentPenaltyRules } from '$lib/data/taxCalculator/penaltyRules';
import { vatRateRules } from '$lib/data/taxCalculator/vatRules';
import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import type { ChecklistBasis } from './checklistBasis';

export function tiedUpByUnregisteredRate(basis: ChecklistBasis, rules: TaxYearRules): number {
	const { registeredRate, unregisteredRate } = rules.constructionIndustryScheme;
	return roundToPence(basis.pay * (unregisteredRate - registeredRate));
}

export function savingOnEachPoundOfCosts(rules: TaxYearRules): number {
	const { incomeTax, nationalInsurance } = rules;
	const { bandsByRegion } = incomeTax;
	const [basicRateBand] = bandsByRegion.restOfUk;
	const { class4 } = nationalInsurance;
	return basicRateBand.rate + class4.mainRate;
}

export function savingFromWorkCosts(basis: ChecklistBasis, rules: TaxYearRules): number {
	return roundToPence(basis.workCosts * savingOnEachPoundOfCosts(rules));
}

export function penaltiesIfSixMonthsLate(): number {
	const { lateFiling, mostInDailyPenalties, sixMonthsLate } = selfAssessmentPenaltyRules;
	return lateFiling + mostInDailyPenalties + sixMonthsLate;
}

export function makingTaxDigitalPenalty(): number {
	return makingTaxDigitalPenaltyRules.penalty;
}

export function vatOnPay(basis: ChecklistBasis): number {
	return roundToPence(basis.pay * vatRateRules.standardRate);
}

export const shareOfShortfallDueInAdvance = 0.5;
