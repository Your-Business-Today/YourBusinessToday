import { describe, expect, it } from 'vitest';
import { rulesFor } from '$lib/data/taxCalculator/taxYearRules';
import { cisRefundFor } from '../cisRefund';
import { deductionCheckOf } from './deductionCheck';
import { noWorkKey, type StatementEntry } from './statementEntry';
import { gapsIn, totalsOf } from './statementLog';
import { statementsCsv } from './statementsCsv';
import { taxMonthsOf } from './taxMonths';

const rules = rulesFor('2026/27');
const entries: StatementEntry[] = [
	{ contractor: 'Alpha Build Ltd', taxMonth: 0, gross: '3000', materials: '500', cis: '500' },
	{ contractor: 'Alpha Build Ltd', taxMonth: 2, gross: '2000', materials: '', cis: '600' },
	{ contractor: '=Beta Homes', taxMonth: 1, gross: '1000', materials: '', cis: '150' }
];

describe('the CIS statement tracker, the prototype’s hand-worked statements', () => {
	it('checks each deduction: 20% of £2,500 checks out, £600 on £2,000 is the 30% rate, £150 on £1,000 is off', () => {
		expect(entries.map((entry) => deductionCheckOf(entry, rules).match)).toEqual(['checksOut', 'unregisteredRate', 'offTheRate']);
	});

	it('finds the month to 5 June missing for Alpha Build, and drops it once marked as no work', () => {
		expect(gapsIn(entries, {})).toEqual([{ contractor: 'Alpha Build Ltd', taxMonth: 1 }]);
		expect(gapsIn(entries, { [noWorkKey('Alpha Build Ltd', 1)]: true })).toEqual([]);
	});

	it('totals £6,000 gross, £500 materials and £1,250 CIS', () => {
		expect(totalsOf(entries)).toMatchObject({ gross: 6000, materials: 500, cis: 1250, statements: 3, contractors: 2 });
	});

	it('hands the refund check £6,000 paid and exactly £1,250 taken, all of which comes back', () => {
		const estimate = cisRefundFor({ paid: 6000, workCosts: 0, deductionChoice: 'registered', exactDeducted: 1250 }, rules);
		expect(estimate.difference).toBe(1250);
	});

	it('writes a CSV of a heading and three rows that marks a contractor starting = as text', () => {
		const csv = statementsCsv(entries, { headings: ['Contractor', 'Tax month', 'Gross paid', 'Materials', 'CIS taken off'], monthLabel: String });
		expect(csv).toContain(`"'=Beta Homes"`);
		expect(csv.trim().split('\r\n')).toHaveLength(4);
	});

	it('ends the first tax month on 5 May with its statement due on 19 May', () => {
		const [first] = taxMonthsOf(rules);
		expect(first).toEqual({ index: 0, endsOn: '2026-05-05', dueOn: '2026-05-19' });
	});
});
