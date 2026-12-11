import { describe, expect, it } from 'vitest';
import { booksActions } from '$lib/server/mcp/actions/booksActions';
import { blankScheduleDraft, fieldsOfDraft } from '$lib/data/books/billingScheduleDraft';
import { billingFormFields } from '$lib/data/books/billingScheduleFormField';
import { moneyInPresses } from './moneyInPresses';

const anyId = '00000000-0000-4000-8000-000000004000';
const everyTypedName = ['name', 'contactName', 'email', 'address', 'customerId', 'issueDate', 'dueDate', 'reference', 'notes', 'to', 'paidOn', 'amount', 'endsOn'];

function formHoldingEverything(): FormData {
	const form = new FormData();
	everyTypedName.forEach((name) => form.append(name, 'typed'));
	form.append('lines', '[]');
	form.append(billingFormFields.scheduleId, anyId);
	form.append(billingFormFields.schedule, JSON.stringify(fieldsOfDraft(blankScheduleDraft('2026-12-11', anyId))));
	return form;
}

describe('every money-in press on the site', () => {
	const form = formHoldingEverything();

	it.each(Object.entries(moneyInPresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const action = booksActions.find((candidate) => candidate.name === press.actionName);
		expect(action?.isWrite).toBe(true);
		const fields = press.fieldsOf(form, { invoiceId: anyId });
		const taken = Object.keys((action?.inputSchema.properties ?? {}) as Record<string, unknown>);
		expect(Object.keys(fields).filter((name) => !taken.includes(name))).toEqual([]);
	});
});
