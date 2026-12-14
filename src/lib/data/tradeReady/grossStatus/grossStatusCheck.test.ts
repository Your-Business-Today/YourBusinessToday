import { describe, expect, it } from 'vitest';
import { rulesFor } from '$lib/data/taxCalculator/taxYearRules';
import type { BusinessForm, GrossReplies } from './grossStatusAnswers';
import { grossStatusCheckFor } from './grossStatusCheck';

const rules = rulesFor('2026/27');
const allYes: GrossReplies = { registered: 'yes', bankAccount: 'yes', returnsOnTime: 'yes', paidOnTime: 'yes' };

function check(form: BusinessForm, people: number, turnover: number | null, replies: GrossReplies = allYes) {
	return grossStatusCheckFor({ form, people, turnover, replies }, rules);
}

describe('the gross payment status checker, the prototype’s four hand-worked cases', () => {
	it('passes a sole trader on £45,000 and keeps £9,000 a year', () => {
		expect(check('soleTrader', 1, 45000)).toMatchObject({ verdict: 'pass', turnoverNeeded: 30000, keptEachYear: 9000 });
	});

	it('fails a sole trader on £25,000, £5,000 short', () => {
		expect(check('soleTrader', 1, 25000)).toMatchObject({ verdict: 'fail', turnoverNeeded: 30000, shortBy: 5000 });
	});

	it('fails a partnership of two on £55,000, £5,000 short of £60,000', () => {
		expect(check('partnership', 2, 55000)).toMatchObject({ verdict: 'fail', turnoverNeeded: 60000, shortBy: 5000 });
	});

	it('passes a partnership of four on £110,000 against the £100,000 cap and keeps £22,000', () => {
		expect(check('partnership', 4, 110000)).toMatchObject({ verdict: 'pass', turnoverNeeded: 100000, keptEachYear: 22000 });
	});
});

describe('the gross payment status checker’s answers', () => {
	it('says check before the questions are answered, fail on a late return and check when unsure', () => {
		expect(check('soleTrader', 1, 45000, {})?.verdict).toBe('check');
		expect(check('soleTrader', 1, 45000, { ...allYes, returnsOnTime: 'no' })?.verdict).toBe('fail');
		expect(check('soleTrader', 1, 45000, { ...allYes, returnsOnTime: 'unsure' })?.verdict).toBe('check');
	});

	it('shows nothing until something is answered', () => {
		expect(check('soleTrader', 1, null, {})).toBeNull();
	});
});
