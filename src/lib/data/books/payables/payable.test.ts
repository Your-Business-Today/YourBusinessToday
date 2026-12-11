import { describe, expect, it } from 'vitest';
import { noBillDetails } from '$lib/data/books/suppliers/supplierRegister';
import { describePayables } from './describePayables';
import { inDueOrder, isOverdueOn, type Payable } from './payable';

const today = '2026-12-11';
const awaiting = { state: 'awaiting', role: 'director' } as const;

function payableDue(dueOn: string | null, expenseDate = '2026-12-01'): Payable {
	const bill = { ...noBillDetails, dueOn, reference: 'INV-7' };
	const isOverdue = isOverdueOn(dueOn, today);
	return { ...bill, expenseId: `cost-${dueOn}`, expenseDate, supplier: 'Acme', description: 'Timber', amount: 120, isOverdue, standing: awaiting };
}

describe('the Payables list', () => {
	it('marks a bill overdue only once its due day has passed', () => {
		expect(isOverdueOn('2026-12-10', today)).toBe(true);
		expect(isOverdueOn(today, today)).toBe(false);
		expect(isOverdueOn(null, today)).toBe(false);
	});

	it('lists the soonest due first and the bills with no due day last', () => {
		const listed = inDueOrder([payableDue(null), payableDue('2026-12-20'), payableDue('2026-12-05')]);
		expect(listed.map((payable) => payable.dueOn)).toEqual(['2026-12-05', '2026-12-20', null]);
	});

	it('says which bills are overdue through the connector', () => {
		const words = describePayables('Harbour', [payableDue('2026-12-05')]);
		expect(words).toContain('(1, 1 overdue)');
		expect(words).toContain('Acme (ref INV-7): Timber, £120.00; OVERDUE, due 5 Dec 2026.');
	});
});
