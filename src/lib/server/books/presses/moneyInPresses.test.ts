import { noVatCharged } from '$lib/data/vat/lineVatChoice';
import { describe, expect, it } from 'vitest';
import { blankScheduleDraft, fieldsOfDraft } from '$lib/data/books/billingScheduleDraft';
import { billingFormFields } from '$lib/data/books/billingScheduleFormField';
import { moneyInPresses } from './moneyInPresses';
import { pressParityOf } from './pressParity.fixture';

const anyId = '00000000-0000-4000-8000-000000004000';
const everyTypedName = ['name', 'contactName', 'email', 'address', 'customerId', 'issueDate', 'dueDate', 'reference', 'notes', 'to', 'paidOn', 'amount', 'endsOn'];

function formHoldingEverything(): FormData {
	const form = new FormData();
	everyTypedName.forEach((name) => form.append(name, 'typed'));
	form.append('lines', '[]');
	form.append(billingFormFields.scheduleId, anyId);
	form.append(billingFormFields.schedule, JSON.stringify(fieldsOfDraft(blankScheduleDraft('2026-12-11', anyId, noVatCharged))));
	return form;
}

describe('every money-in press on the site', () => {
	const form = formHoldingEverything();

	it.each(Object.entries(moneyInPresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form, { invoiceId: anyId });
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});
});

describe('changing a draft invoice on the site', () => {
	it('sends an emptied reference and notes so the change clears them, and keeps the dates left empty', () => {
		const form = new FormData();
		form.append('customerId', anyId);
		form.append('issueDate', '');
		form.append('reference', '');
		form.append('lines', '[]');
		expect(moneyInPresses.changeDraftInvoice.fieldsOf(form, { invoiceId: anyId })).toEqual({ invoiceId: anyId, customerId: anyId, reference: '', notes: '', lines: [] });
	});
});
