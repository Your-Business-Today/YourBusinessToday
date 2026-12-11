import { describe, expect, it } from 'vitest';
import { ageBandOf } from './ageBands';
import { agedDebtsOf, type OwedInvoice } from './agedDebts';
import { describeAgedDebts } from './describeAgedDebts';
import { customerStatementFilenameOf, type CustomerStatement } from './customerStatement';

const asAt = '2026-12-11';
const owed = (invoiceId: string, customerId: string, dueDate: string, amount: number): OwedInvoice => ({ invoiceId, customerId, printedNumber: `INV-${invoiceId}`, issueDate: '2026-08-01', dueDate, owed: amount });

describe('aged debts', () => {
	it('bands each invoice by days past its due day', () => {
		expect(ageBandOf('2026-12-20', asAt)).toBe('notDue');
		expect(ageBandOf(asAt, asAt)).toBe('notDue');
		expect(ageBandOf('2026-11-11', asAt)).toBe('days1to30');
		expect(ageBandOf('2026-11-10', asAt)).toBe('days31to60');
		expect(ageBandOf('2026-09-12', asAt)).toBe('days61to90');
		expect(ageBandOf('2026-09-11', asAt)).toBe('over90');
	});

	it('totals each customer and every band, the most owed first', () => {
		const names = new Map([['acme', 'Acme'], ['brook', 'Brook']]);
		const aged = agedDebtsOf([owed('1', 'acme', '2026-12-20', 100), owed('2', 'brook', '2026-11-01', 300), owed('3', 'acme', '2026-08-01', 50)], names, asAt);
		expect(aged.customers.map((debts) => [debts.customerName, debts.total])).toEqual([['Brook', 300], ['Acme', 150]]);
		expect(aged.bands).toEqual({ notDue: 100, days1to30: 0, days31to60: 300, days61to90: 0, over90: 50 });
		expect(aged.total).toBe(450);
		expect(describeAgedDebts('Harbour', aged)).toContain('Brook: £300.00');
	});

	it('names the statement file for the customer and the day', () => {
		const statement = { asAt, customer: { name: 'Acme & Sons Ltd', address: '', email: '', facts: [] } } as unknown as CustomerStatement;
		expect(customerStatementFilenameOf(statement)).toBe('Statement-Acme-Sons-Ltd-2026-12-11.pdf');
	});
});
