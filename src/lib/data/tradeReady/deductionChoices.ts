import type { ConstructionIndustrySchemeRules } from '$lib/data/taxCalculator/constructionRuleTypes';

export type DeductionChoice = 'registered' | 'unregistered' | 'unsure';

export const deductionChoices = {
	registered: 'registered',
	unregistered: 'unregistered',
	unsure: 'unsure'
} as const satisfies Record<DeductionChoice, DeductionChoice>;

export function deductionRateFor(choice: DeductionChoice, scheme: ConstructionIndustrySchemeRules): number {
	if (choice === deductionChoices.unregistered) return scheme.unregisteredRate;
	return scheme.registeredRate;
}
