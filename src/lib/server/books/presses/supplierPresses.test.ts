import { describe, expect, it } from 'vitest';
import { supplierPresses } from './supplierPresses';
import { pressParityOf } from './pressParity.fixture';

function formHoldingEverything(): FormData {
	const form = new FormData();
	['name', 'group', 'email', 'expenseId', 'reference', 'dueOn', 'fileUrl'].forEach((name) => form.append(name, 'typed'));
	return form;
}

describe('every supplier press on the site', () => {
	const form = formHoldingEverything();

	it.each(Object.entries(supplierPresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form, { supplierId: 'supplier' });
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});
});
