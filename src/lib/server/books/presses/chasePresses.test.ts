import { describe, expect, it } from 'vitest';
import { chasePresses } from './chasePresses';
import { pressParityOf } from './pressParity.fixture';

const anyId = '00000000-0000-4000-8000-000000000346';
const params = { customerId: anyId };

function formHoldingEverything(): FormData {
	const form = new FormData();
	[['chasedOn', '2026-12-11'], ['method', 'phone'], ['note', 'Will pay Friday'], ['promisedAmount', '500'], ['promisedOn', '2026-12-18'], ['nextChaseOn', '2026-12-19']].forEach(([name, value]) => form.append(name, value));
	form.append('invoiceId', anyId);
	form.append('reason', 'In dispute');
	return form;
}

describe('every press on a customer chasing page', () => {
	const form = formHoldingEverything();

	it.each(Object.entries(chasePresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form, params);
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});

	it('sends every ticked invoice as one of the invoices the chase covers', () => {
		const fields = chasePresses.recordChase.fieldsOf(form, params) as { invoiceIds: string[]; customerId: string };
		expect(fields).toMatchObject({ customerId: anyId, invoiceIds: [anyId] });
	});
});
