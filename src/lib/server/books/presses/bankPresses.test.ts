import { describe, expect, it } from 'vitest';
import { bankPresses } from './bankPresses';
import { pressParityOf } from './pressParity.fixture';

const typedNames = ['bankLineId', 'bankRuleId', 'counterparty', 'direction', 'expenseAccountId', 'description', 'costCentreId', 'accountId'];

function formHolding(matchedAs: string, applyNow: string): FormData {
	const form = new FormData();
	typedNames.forEach((name) => form.append(name, 'typed'));
	form.append('matchedAs', matchedAs);
	form.append('applyNow', applyNow);
	return form;
}

describe('every press on the Bank page beside matching', () => {
	const form = formHolding('cost', 'on');

	it.each(Object.entries(bankPresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form);
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});

	it('takes one line out by its id, as the action takes a list', () => {
		expect(bankPresses.deleteBankLine.fieldsOf(form)).toEqual({ bankLineIds: ['typed'] });
	});

	it('sets a rule for a cost with its coding, and states whether to match the lines already in', () => {
		const rule = bankPresses.setBankRule.fieldsOf(form);
		expect(rule).toMatchObject({ cost: { expenseAccountId: 'typed', description: 'typed', costCentreId: 'typed' }, applyNow: true });
		expect(rule).not.toHaveProperty('account');
	});

	it('sets a rule for another account, and says no to matching now when the box was left', () => {
		const rule = bankPresses.setBankRule.fieldsOf(formHolding('account', ''));
		expect(rule).toMatchObject({ account: { accountId: 'typed', description: 'typed' }, applyNow: false });
		expect(pressParityOf(bankPresses.setBankRule, formHolding('account', '')).namesNotTaken).toEqual([]);
	});
});

describe('bringing in a statement on the Bank page', () => {
	it('sends the pasted lines with whether the rules match them', () => {
		const form = new FormData();
		form.append('statement', '2026-11-30,Anthropic,,-18.00');
		form.append('applyRules', 'on');
		expect(bankPresses.importBankLines.fieldsOf(form)).toEqual({ lines: [{ date: '2026-11-30', counterparty: 'Anthropic', amount: -18 }], applyRules: true });
	});

	it('answers with why a row cannot be read rather than sending it', () => {
		const form = new FormData();
		form.append('statement', '2026-11-30,Anthropic,,eighteen');
		expect(bankPresses.importBankLines.fieldsOf(form)).toMatch(/^Row 1/);
	});
});
