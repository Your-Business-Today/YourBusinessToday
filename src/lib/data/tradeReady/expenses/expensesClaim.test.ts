import { describe, expect, it } from 'vitest';
import { rulesFor } from '$lib/data/taxCalculator/taxYearRules';
import { expensesShownFor, type ExpenseAmounts } from './expenseItems';
import { expensesClaimFor } from './expensesClaim';

const rules = rulesFor('2026/27');
const electricianItems = expensesShownFor('electrician');
const middleOfThirtyToFifty = 40000;

function claimFor(amounts: ExpenseAmounts, miles = 0) {
	return expensesClaimFor({ amounts, itemsShown: electricianItems, miles, pay: middleOfThirtyToFifty }, rules);
}

describe('expenses by trade, the prototype’s hand-worked electrician', () => {
	it('offers the trading allowance when £600 of tools is all there is', () => {
		expect(claimFor({ tools: 600 }).tradingAllowanceSaving).not.toBeNull();
	});

	it('claims £6,000 for 12,000 miles, £7,200 in all, and saves £1,872', () => {
		const claim = claimFor({ tools: 1000, ppe: 200 }, 12000);
		expect(claim.mileage).toBe(6000);
		expect(claim.total).toBe(7200);
		expect(claim.saved).toBeCloseTo(1872, 2);
		expect(claim.tradingAllowanceSaving).toBeNull();
	});

	it('warns when mileage and van running costs are both put in', () => {
		expect(claimFor({ tools: 1000, ppe: 200, vanRunning: 500 }, 12000).isClaimingMileageWithVehicleCosts).toBe(true);
		expect(claimFor({ tools: 1000, ppe: 200, vanRunning: 500 }).isClaimingMileageWithVehicleCosts).toBe(false);
	});

	it('lists nothing extra for a trade it does not know', () => {
		expect(expensesShownFor('other')).not.toContain('testEquipment');
		expect(electricianItems).toContain('testEquipment');
	});
});
