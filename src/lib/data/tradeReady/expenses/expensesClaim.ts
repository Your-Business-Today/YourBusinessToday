import { roundToPence } from '$lib/data/books/money';
import { claimMileage } from '$lib/data/taxCalculator/allowableClaims';
import { tradingAllowanceRules } from '$lib/data/taxCalculator/sharedRules';
import { vehicleTypes } from '$lib/data/taxCalculator/takeHomeInputs';
import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import { selfEmployedTaxOn } from '../cisRefund';
import { vehicleCosts, type ExpenseAmounts, type ExpenseItemId } from './expenseItems';

export type ExpenseFigures = { amounts: ExpenseAmounts; itemsShown: ExpenseItemId[]; miles: number; pay: number };

export type ExpensesClaim = {
	mileage: number;
	total: number;
	saved: number;
	isClaimingMileageWithVehicleCosts: boolean;
	tradingAllowanceSaving: number | null;
};

export function expensesClaimFor(figures: ExpenseFigures, rules: TaxYearRules): ExpensesClaim {
	const { amount: mileage } = claimMileage(vehicleTypes.carOrVan, figures.miles, rules.mileage);
	const costs = figures.itemsShown.reduce((total, id) => total + (figures.amounts[id] ?? 0), 0);
	const total = roundToPence(costs + mileage);
	const hasVehicleCosts = vehicleCosts.some((id) => (figures.amounts[id] ?? 0) > 0);
	return {
		mileage,
		total,
		saved: taxSavedBy(total, figures.pay, rules),
		isClaimingMileageWithVehicleCosts: mileage > 0 && hasVehicleCosts,
		tradingAllowanceSaving: tradingAllowanceSavingFor(total, figures.pay, rules)
	};
}

function taxSavedBy(costs: number, pay: number, rules: TaxYearRules): number {
	const { due: dueClaimingNothing } = selfEmployedTaxOn(pay, 0, rules);
	const { due } = selfEmployedTaxOn(pay, costs, rules);
	return roundToPence(dueClaimingNothing - due);
}

function tradingAllowanceSavingFor(total: number, pay: number, rules: TaxYearRules): number | null {
	const { allowance } = tradingAllowanceRules;
	const isUnderAllowance = total > 0 && total < allowance;
	if (!isUnderAllowance) return null;
	return taxSavedBy(allowance, pay, rules);
}
