import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { beyondTheCostRefusal, costAllocationLimits, costAllocationRefusals, readAllocations } from './costAllocationRules';
import { costMappingOf, costsToMapOf } from './costMapping';
import { describeCostsToMap } from './describeCostMapping';
import { describeInvoiceCosts, invoiceCostsOf } from './invoiceCosts';

const firstInvoice = '00000000-0000-4000-8000-000000000001';
const secondInvoice = '00000000-0000-4000-8000-000000000002';
const cost = { expenseId: 'cost-1', expenseDate: '2026-12-01', supplier: 'Timber Co', description: 'Joists', amount: 1000 };
const share = (invoiceId: string, amount: number) => ({ invoiceId, printedNumber: 'INV-0001', customerName: 'Acme', amount });

describe('the shares of a cost as given', () => {
	it('takes invoices by id with amounts above zero, as typed or as numbers', () => {
		expect(readAllocations([{ invoiceId: firstInvoice, amount: '600.50' }, { invoiceId: secondInvoice, amount: 399.5 }])).toEqual([
			{ invoiceId: firstInvoice, amount: 600.5 },
			{ invoiceId: secondInvoice, amount: 399.5 }
		]);
		expect(readAllocations([])).toEqual([]);
	});

	it('refuses what no column holds, naming the field, and an invoice named twice', () => {
		expect(readAllocations('all of it')).toBe(costAllocationRefusals.allocationsNotAList);
		expect(readAllocations([{ invoiceId: 'INV-1', amount: 1 }])).toBe(costAllocationRefusals.invoiceNotAnId);
		expect(readAllocations([{ invoiceId: firstInvoice, amount: 0 }])).toBe(costAllocationRefusals.amountNothing);
		expect(readAllocations([{ invoiceId: firstInvoice, amount: 1.005 }])).toContain('decimal places');
		expect(readAllocations([{ invoiceId: firstInvoice, amount: 1 }, { invoiceId: firstInvoice, amount: 2 }])).toBe(costAllocationRefusals.invoiceTwice);
		const tooMany = Array.from({ length: costAllocationLimits.mostInvoices + 1 }, () => ({ invoiceId: firstInvoice, amount: 1 }));
		expect(readAllocations(tooMany)).toBe(costAllocationRefusals.tooManyInvoices);
	});

	it('never come to more than the cost', () => {
		expect(beyondTheCostRefusal([{ invoiceId: firstInvoice, amount: 600 }, { invoiceId: secondInvoice, amount: 400 }], 1000)).toBeNull();
		expect(beyondTheCostRefusal([{ invoiceId: firstInvoice, amount: 600 }, { invoiceId: secondInvoice, amount: 400.01 }], 1000)).toContain('beyond the cost');
	});
});

describe('a cost as it is mapped', () => {
	it('stands as not mapped, mapped in part or mapped, and only the first two are left to map', () => {
		const unmapped = costMappingOf(cost, []);
		const part = costMappingOf({ ...cost, expenseId: 'cost-2', expenseDate: '2026-11-01' }, [share(firstInvoice, 250)]);
		const mapped = costMappingOf({ ...cost, expenseId: 'cost-3' }, [share(firstInvoice, 600), share(secondInvoice, 400)]);
		expect([unmapped.standing, part.standing, mapped.standing]).toEqual(['unmapped', 'part', 'mapped']);
		expect(part.unallocated).toBe(750);
		expect(costsToMapOf([unmapped, part, mapped]).map((mapping) => mapping.expenseId)).toEqual(['cost-2', 'cost-1']);
		expect(describeCostsToMap('Acme', [])).toContain('Every cost');
	});

	it('shows on its invoice with what the costs come to', () => {
		const carried = invoiceCostsOf([{ ...cost, amount: 250 }, { ...cost, expenseId: 'cost-2', amount: 100.5 }]);
		expect(carried.total).toBe(350.5);
		expect(describeInvoiceCosts('INV-0001', carried)).toContain('INV-0001 carries');
	});

	it('is held by 0351 to amounts above zero and to the cost on every write', () => {
		const migration = readFileSync('migrations/0351_books_cost_allocations.sql', 'utf8');
		expect(migration).toContain('amount numeric(12, 2) not null check (amount > 0)');
		expect(migration).toContain('unique (expense_id, invoice_id)');
		expect(migration).toContain('if mapped_total > cost_amount then');
	});
});
