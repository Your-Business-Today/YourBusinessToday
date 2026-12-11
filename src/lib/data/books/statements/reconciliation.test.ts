import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { noBillDetails, type SupplierBill } from '$lib/data/books/suppliers/supplierRegister';
import { autoMatchedBills } from './autoMatch';
import { reconcile } from './reconciliation';
import { readStatementLines } from './statementLines';
import { statementLimits, statementLineKinds, statementRefusals } from './statementRules';
import type { StatementLine, SupplierStatement } from './supplierStatement';

const bill = (expenseId: string, reference: string, amount: number, expenseDate: string, paidOn: string | null = null): SupplierBill => ({
	...noBillDetails,
	reference,
	expenseId,
	expenseDate,
	description: 'Timber',
	amount,
	paidOn
});

const bills = [bill('b1', 'INV-1', 100, '2026-08-20'), bill('b2', 'INV-2', 50, '2026-11-10'), bill('b3', 'INV-3', 70, '2026-11-12'), bill('b4', 'INV-0', 40, '2026-07-01', '2026-08-01')];

const line = (id: string, kind: StatementLine['kind'], reference: string, amount: number, lineOn: string, expenseId: string | null = null): StatementLine => ({ id, kind, reference, amount, lineOn, expenseId });

describe('a supplier statement filed line by line', () => {
	it('checks every line against its column and names the line it refuses', () => {
		expect(readStatementLines([])).toBe(statementRefusals.noLines);
		expect(readStatementLines([{ lineOn: '2026-11-02', kind: 'invoice', amount: 10 }, { lineOn: '2026-11-31', kind: 'invoice', amount: 5 }])).toMatch(/^Line 2: lineOn is not a day/);
		expect(readStatementLines([{ lineOn: '2026-11-02', kind: 'refund', amount: 10 }])).toBe(`Line 1: ${statementRefusals.kindUnknown}`);
		expect(readStatementLines([{ lineOn: '2026-11-02', kind: 'invoice', reference: 'x'.repeat(statementLimits.longestReference + 1), amount: 10 }])).toBe(`Line 1: ${statementRefusals.referenceTooLong}`);
	});

	it('matches invoice lines by reference, else by amount, each bill once, and leaves credits to a person', () => {
		const given = [
			{ lineOn: '2026-11-10', kind: 'invoice', reference: 'inv-2', amount: 50 },
			{ lineOn: '2026-11-12', kind: 'invoice', reference: '', amount: 70 },
			{ lineOn: '2026-11-15', kind: 'invoice', reference: 'INV-9', amount: 70 },
			{ lineOn: '2026-11-20', kind: 'credit', reference: 'CN-1', amount: 100 }
		] as const;
		expect(autoMatchedBills([...given], bills)).toEqual(['b2', 'b3', null, null]);
	});
});

describe('the statement set against the books', () => {
	const statement: SupplierStatement = {
		id: 's1',
		supplierId: 'acme',
		statementOn: '2026-11-30',
		filedByName: 'Ann',
		filedAt: '2026-12-01T09:00:00Z',
		lines: [line('l1', 'invoice', 'INV-2', 50, '2026-11-10', 'b2'), line('l2', 'invoice', 'INV-9', 30, '2026-08-15'), line('l3', 'credit', 'CN-1', 20, '2026-11-20'), line('l4', 'payment', '', 10, '2026-11-25')]
	};
	const found = reconcile(statement, bills);

	it('lists what is missing on either side and the credits not yet allocated', () => {
		expect(found.missingFromBooks.map((missing) => missing.id)).toEqual(['l2']);
		expect(found.missingFromStatement.map((missing) => missing.expenseId)).toEqual(['b1', 'b3']);
		expect(found.unallocatedCredits.map((credit) => credit.id)).toEqual(['l3']);
	});

	it('compares the balances and ages the debt still owed on the statement’s day', () => {
		expect(found).toMatchObject({ statementBalance: 50, booksOwed: 220, difference: -170 });
		expect(found.ageing).toEqual({ current: 50, over30: 0, over60: 0, over90: 30 });
	});
});

describe('0345 holds the same lists and limits as the door', () => {
	const migration = readFileSync('migrations/0345_books_supplier_statements.sql', 'utf8');

	it('allows the same kinds of line and the same longest reference', () => {
		expect(migration).toContain(`kind in (${statementLineKinds.map((kind) => `'${kind}'`).join(', ')})`);
		expect(migration).toContain(`char_length(reference) <= ${statementLimits.longestReference}`);
	});
});
