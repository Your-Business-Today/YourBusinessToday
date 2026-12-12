import { describe, expect, it } from 'vitest';
import { statementLinesOf, statementsOf, type StarlingFeedItem } from './starlingFeedLines';
import { validateBankLine, type BankLineInput } from '../bankLineRules';

const settledPayment: StarlingFeedItem = {
	amount: { minorUnits: 165000 },
	direction: 'IN',
	transactionTime: '2026-11-29T10:15:00.000Z',
	status: 'SETTLED',
	source: 'FASTER_PAYMENTS_IN',
	counterPartyName: 'Jewel PFP',
	reference: 'INV-0042'
};

describe('Starling transactions as statement lines', () => {
	it('keep money in above zero and money out below, in pounds', () => {
		const out = { ...settledPayment, direction: 'OUT', amount: { minorUnits: 1999 }, transactionTime: '2026-11-29T11:00:00.000Z' };
		const amounts = statementLinesOf([settledPayment, out]).map((line) => line.amount);
		expect(amounts).toEqual([1650, -19.99]);
	});

	it('are dated on a UK clock, so a payment just after midnight in summer falls on the UK day', () => {
		const [line] = statementLinesOf([{ ...settledPayment, transactionTime: '2026-07-01T23:30:00.000Z' }]);
		expect(line.date).toBe('2026-07-02');
	});

	it('leave out a payment still pending, which a later night brings in', () => {
		expect(statementLinesOf([{ ...settledPayment, status: 'PENDING' }])).toEqual([]);
	});

	it('come oldest first whatever order Starling gives them in', () => {
		const earlier = { ...settledPayment, transactionTime: '2026-11-28T09:00:00.000Z', reference: 'earlier' };
		expect(statementLinesOf([settledPayment, earlier]).map((line) => line.reference)).toEqual(['earlier', 'INV-0042']);
	});
});

describe('feed lines the books will take', () => {
	it('pass the books\' own check as they are, with the balance left out', () => {
		const out = { ...settledPayment, direction: 'OUT', counterPartyName: undefined, reference: undefined, source: undefined };
		const lines = statementLinesOf([settledPayment, out]);
		expect(lines.map((line) => validateBankLine(line))).toEqual(lines);
	});
});

describe('a long feed cut into statements', () => {
	const lineOn = (date: string): BankLineInput => ({ date, counterparty: 'Shop', reference: '', kind: '', amount: -1, balanceAfter: null });

	it('keeps each day whole in one statement of at most five hundred lines', () => {
		const firstDay = Array.from({ length: 300 }, () => lineOn('2026-11-01'));
		const secondDay = Array.from({ length: 300 }, () => lineOn('2026-11-02'));
		expect(statementsOf([...firstDay, ...secondDay]).map((statement) => statement.length)).toEqual([300, 300]);
	});
});
