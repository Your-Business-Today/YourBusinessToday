import { describe, expect, it } from 'vitest';
import { rulesFor } from '$lib/data/taxCalculator/taxYearRules';
import type { ChecklistAnswers } from './checklistAnswers';
import { rankChecklist, type RankedChecklist } from './checklistRanking';

const rules = rulesFor('2026/27');
const electricianAt30Percent: ChecklistAnswers = {
	trade: 'electrician',
	workingArrangement: 'soleTrader',
	payBracket: 'from30To50',
	deduction: 'unregistered',
	vat: 'no'
};
const nothingTyped = { paid: null, workCosts: null };

function stakeOf({ shown }: RankedChecklist, id: string) {
	const item = shown.find((shownItem) => shownItem.id === id);
	return item?.stake;
}

describe('the checklist ranked by money at stake', () => {
	const ranked = rankChecklist(electricianAt30Percent, nothingTyped, {}, rules);
	const amountOf = (id: string) => stakeOf(ranked, id)?.amount;

	it.each([
		['statements', 12000],
		['refund', 5908.2],
		['taxReference', 4000],
		['cisRegistration', 4000],
		['taxReturn', 1300],
		['workCosts', 1040],
		['makingTaxDigital', 200],
		['workAccount', 0]
	])('puts the prototype’s hand-worked %s at £%d', (id, amount) => {
		expect(amountOf(id)).toBeCloseTo(amount, 0);
	});

	it('ranks the open items from the most money down, statements first', () => {
		const amounts = ranked.open.map(({ stake }) => stake.amount ?? 0);
		expect(amounts).toEqual([...amounts].sort((first, second) => second - first));
		expect(ranked.open[0].id).toBe('statements');
	});

	it('keeps the three on-site items apart', () => {
		expect(ranked.onSite.map(({ id }) => id)).toEqual(['insurance', 'siteCard', 'rightToWork']);
	});

	it('sinks an item marked done into the sorted list', () => {
		const afterDone = rankChecklist(electricianAt30Percent, nothingTyped, { statements: 'done' }, rules);
		expect(afterDone.open[0].id).not.toBe('statements');
		expect(afterDone.sorted.map(({ id }) => id)).toEqual(['statements']);
	});

	it('takes the pay and costs typed into the refund check, keeping the 30% answer', () => {
		const typed = rankChecklist(electricianAt30Percent, { paid: 30000, workCosts: 3000 }, {}, rules);
		const refund = stakeOf(typed, 'refund');
		expect(typed.basis).toMatchObject({ pay: 30000, workCosts: 3000, deductionRate: 0.3, isPayTyped: true, areWorkCostsTyped: true });
		expect(refund?.amount).toBeCloseTo(5248.2, 2);
	});
});
