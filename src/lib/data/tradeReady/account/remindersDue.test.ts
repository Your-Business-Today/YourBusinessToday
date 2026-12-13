import { describe, expect, it } from 'vitest';
import { validateTradeReadySave } from './tradeReadySaveRules';
import { remindersDueTomorrow } from './remindersDue';

const selfEmployed = { workingArrangement: 'soleTrader', payBracket: 'from30To50', deduction: 'registered' } as const;

describe('the reminders due tomorrow', () => {
	it('names paying through the tax code the day before 30/12/2026', () => {
		expect(remindersDueTomorrow(new Date(2026, 11, 29, 7), selfEmployed)).toEqual([
			{ key: 'payThroughTaxCode:2026-12-30', kind: 'payThroughTaxCode', dueOn: '2026-12-30', taxYear: '2025/26' }
		]);
	});

	it('names the CIS statement day on the 18th of each month', () => {
		const [statement] = remindersDueTomorrow(new Date(2027, 0, 18, 7), selfEmployed);
		expect(statement).toMatchObject({ key: 'statement:2027-01-19', kind: 'statement' });
	});

	it('leaves out the statement day for someone paid gross', () => {
		expect(remindersDueTomorrow(new Date(2027, 0, 18, 7), { ...selfEmployed, deduction: 'gross' })).toEqual([]);
	});

	it('names a quarterly update only for someone in Making Tax Digital', () => {
		const inIt = remindersDueTomorrow(new Date(2027, 1, 6, 7), selfEmployed).map(({ kind }) => kind);
		const notInIt = remindersDueTomorrow(new Date(2027, 1, 6, 7), { ...selfEmployed, payBracket: 'under20' }).map(({ kind }) => kind);
		expect(inIt).toEqual(['quarterlyUpdate']);
		expect(notInIt).toEqual([]);
	});

	it('names nothing on a day before nothing', () => {
		expect(remindersDueTomorrow(new Date(2027, 2, 10, 7), selfEmployed)).toEqual([]);
	});
});

describe('what can be saved to an account', () => {
	it('takes the phone’s object in a known language', () => {
		expect(validateTradeReadySave({ answers: {} }, 'pl')).toBeNull();
	});

	it('refuses an unknown language, a list and an oversized save, naming the field', () => {
		expect(validateTradeReadySave({}, 'de')).toMatch(/^language/);
		expect(validateTradeReadySave([], 'en')).toMatch(/^saved/);
		expect(validateTradeReadySave({ note: 'x'.repeat(200001) }, 'en')).toMatch(/at most 200000/);
	});
});
