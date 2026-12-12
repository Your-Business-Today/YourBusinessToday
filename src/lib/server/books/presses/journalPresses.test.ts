import { describe, expect, it } from 'vitest';
import { blankJournalLine, fieldsOfJournalLine } from '$lib/data/books/presses/journalChoices';
import { journalPresses } from './journalPresses';
import { pressParityOf } from './pressParity.fixture';

const typedNames = ['journalDate', 'description', 'monthKey', 'amount', 'expenseAccountId', 'costCentreId', 'firstMonthKey', 'totalAmount'];

function formHoldingEverything(): FormData {
	const form = new FormData();
	typedNames.forEach((name) => form.append(name, 'typed'));
	form.append('monthCount', '12');
	form.append('lines', JSON.stringify([fieldsOfJournalLine({ ...blankJournalLine(), accountId: 'bank', debit: '120.50' })]));
	return form;
}

describe('every press that posts to the ledger from the Reports page', () => {
	const form = formHoldingEverything();

	it.each(Object.entries(journalPresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form);
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});

	it('sends each journal line with only the boxes typed in, so a debit line sends no credit', () => {
		expect(journalPresses.postJournal.fieldsOf(form)).toMatchObject({ lines: [{ accountId: 'bank', debit: '120.50' }] });
	});

	it('sends the months a prepayment covers as the whole number typed', () => {
		expect(journalPresses.releasePrepayment.fieldsOf(form)).toMatchObject({ monthCount: 12 });
	});
});
