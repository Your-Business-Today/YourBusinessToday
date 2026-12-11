import { describe, expect, it } from 'vitest';
import { chaserPresses } from './chaserPresses';
import { pressParityOf } from './pressParity.fixture';

const anyId = '00000000-0000-4000-8000-000000000347';
const params = { customerId: anyId };

function formHoldingEverything(): FormData {
	const form = new FormData();
	[['sendTo', 'accounts@example.com'], ['subject', 'Payment due'], ['body', 'Please pay.'], ['nextChaseOn', '2026-12-18'], ['draftId', anyId]].forEach(([name, value]) => form.append(name, value));
	form.append('invoiceId', anyId);
	return form;
}

describe('every press on the chasers', () => {
	const form = formHoldingEverything();

	it.each(Object.entries(chaserPresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form, params);
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});

	it('drafts for the customer on the page, covering every ticked invoice', () => {
		expect(chaserPresses.draftChaser.fieldsOf(form, params)).toMatchObject({ customerId: anyId, invoiceIds: [anyId], subject: 'Payment due' });
	});
});
