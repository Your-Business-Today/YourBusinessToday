import { earliestMakingTaxDigitalRules } from '$lib/data/taxCalculator/sharedRules';
import { rulesFor } from '$lib/data/taxCalculator/taxYearRules';
import type { TaxYearName } from '$lib/data/taxCalculator/taxRuleTypes';

export type MakingTaxDigitalStage = {
	qualifyingIncomeOver: number;
	appliesFrom: string;
	measuredOnTaxYear: string;
	sourceUrl: string;
};

const yearsWithALaterStage: TaxYearName[] = ['2025/26', '2026/27'];

function laterStageMeasuredOn(taxYear: TaxYearName): MakingTaxDigitalStage {
	const { makingTaxDigital } = rulesFor(taxYear);
	return {
		qualifyingIncomeOver: makingTaxDigital.qualifyingIncomeThreshold,
		appliesFrom: makingTaxDigital.appliesFrom,
		measuredOnTaxYear: taxYear,
		sourceUrl: makingTaxDigital.sourceUrl
	};
}

const firstStage: MakingTaxDigitalStage = {
	qualifyingIncomeOver: earliestMakingTaxDigitalRules.qualifyingIncomeThreshold,
	appliesFrom: earliestMakingTaxDigitalRules.appliesFrom,
	measuredOnTaxYear: earliestMakingTaxDigitalRules.measuredOnTaxYear,
	sourceUrl: earliestMakingTaxDigitalRules.sourceUrl
};

export const makingTaxDigitalStages: MakingTaxDigitalStage[] = [firstStage, ...yearsWithALaterStage.map(laterStageMeasuredOn)];
