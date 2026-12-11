import { describe, expect, it } from 'vitest';
import { pressParityOf } from './pressParity.fixture';
import { moneyOutPresses } from './moneyOutPresses';

const everyName = ['bankLineId', 'cashflowItemId', 'expenseId', 'expenseDate', 'supplier', 'description', 'amount', 'expenseAccountId',
	'costCentreId', 'paidOn', 'invoiceId', 'title', 'direction', 'repeats', 'firstMonth', 'lastMonth', 'notes', 'reference', 'dueOn', 'fileUrl'];

function formHoldingEverything(): FormData {
	const form = new FormData();
	everyName.forEach((name) => form.append(name, 'typed'));
	['isPaidUpFront', 'isPaid'].forEach((name) => form.append(name, 'on'));
	return form;
}

describe('every money-out and cash press on the site', () => {
	const form = formHoldingEverything();

	it.each(Object.entries(moneyOutPresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form);
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});
});
