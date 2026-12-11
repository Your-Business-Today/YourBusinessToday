import { describe, expect, it } from 'vitest';
import { payablePresses } from './payablePresses';
import { pressParityOf } from './pressParity.fixture';

const anyId = '00000000-0000-4000-8000-000000000342';

function formHoldingEverything(): FormData {
	const form = new FormData();
	form.append('expenseId', anyId);
	form.append('reason', 'The hours on it are not the hours worked.');
	return form;
}

describe('every press on the Payables page', () => {
	const form = formHoldingEverything();

	it.each(Object.entries(payablePresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form);
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});
});
