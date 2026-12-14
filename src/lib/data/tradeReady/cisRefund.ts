import { roundToPence } from '$lib/data/books/money';
import { taxRegions, type TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import { taxOnEarnings } from '$lib/data/taxCalculator/taxOnEarnings';
import { deductionRateFor, type DeductionChoice } from './deductionChoices';

export type RefundCheckFigures = {
	paid: number;
	workCosts: number;
	deductionChoice: DeductionChoice;
	exactDeducted: number | null;
};

export type SelfEmployedTax = {
	profit: number;
	personalAllowance: number;
	taxableProfit: number;
	incomeTax: number;
	class4: number;
	due: number;
};

export type CisRefundEstimate = SelfEmployedTax & {
	deducted: number;
	difference: number;
	tiedUpByUnregisteredRate: number;
};

export function selfEmployedTaxOn(paid: number, workCosts: number, rules: TaxYearRules): SelfEmployedTax {
	const profit = Math.max(0, paid - workCosts);
	const { nationalInsurance } = rules;
	const tax = taxOnEarnings(profit, nationalInsurance.class4, rules, taxRegions.restOfUk);
	return {
		profit,
		personalAllowance: tax.personalAllowance,
		taxableProfit: roundToPence(profit - tax.personalAllowance),
		incomeTax: tax.incomeTax,
		class4: tax.nationalInsurance,
		due: roundToPence(tax.incomeTax + tax.nationalInsurance)
	};
}

export function cisRefundFor(figures: RefundCheckFigures, rules: TaxYearRules): CisRefundEstimate {
	const { constructionIndustryScheme: scheme } = rules;
	const tax = selfEmployedTaxOn(figures.paid, figures.workCosts, rules);
	const rate = deductionRateFor(figures.deductionChoice, scheme);
	const deducted = figures.exactDeducted ?? roundToPence(figures.paid * rate);
	const isUnregisteredRate = rate === scheme.unregisteredRate;
	const higherRateShare = scheme.unregisteredRate - scheme.registeredRate;
	return {
		...tax,
		deducted,
		difference: roundToPence(deducted - tax.due),
		tiedUpByUnregisteredRate: isUnregisteredRate ? roundToPence(figures.paid * higherRateShare) : 0
	};
}
