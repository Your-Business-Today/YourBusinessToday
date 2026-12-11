import { describe, expect, it } from 'vitest';
import { costMappingPresses } from './costMappingPresses';
import { pressParityOf } from './pressParity.fixture';

const expenseId = '00000000-0000-4000-8000-000000000351';
const invoiceId = '00000000-0000-4000-8000-000000000352';

describe('mapping a cost to its invoices from its page', () => {
	const form = new FormData();
	[['invoiceId', invoiceId], ['amount', '120.50'], ['invoiceId', ''], ['amount', '']].forEach(([name, value]) => form.append(name, value));

	it('runs the connector action that writes and takes every field it sends', () => {
		const parity = pressParityOf(costMappingPresses.mapCost, form, { expenseId });
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});

	it('sends each row with an invoice chosen as one share, as typed', () => {
		expect(costMappingPresses.mapCost.fieldsOf(form, { expenseId })).toEqual({ expenseId, allocations: [{ invoiceId, amount: '120.50' }] });
	});
});
