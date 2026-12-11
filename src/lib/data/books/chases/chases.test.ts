import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { CustomerDebts, DebtInvoice } from '$lib/data/books/agedDebts/agedDebts';
import { emptyBands } from '$lib/data/books/agedDebts/ageBands';
import type { Chase, ChaseHold } from './chase';
import { readChaseInput } from './chaseInput';
import { chaseLimits, chaseMethods, chaseRefusals } from './chaseRules';
import { chaseStandingsOf, customersDueToChase } from './chaseStanding';

const customerId = '11111111-1111-4111-8111-111111111111';
const lateId = '22222222-2222-4222-8222-222222222222';
const notDueId = '33333333-3333-4333-8333-333333333333';
const today = '2026-12-11';

const invoice = (invoiceId: string, dueDate: string, band: DebtInvoice['band']): DebtInvoice => ({ invoiceId, customerId, printedNumber: `INV-${invoiceId.slice(0, 1)}`, issueDate: '2026-10-01', dueDate, owed: 100, band });
const debts: CustomerDebts = { customerId, customerName: 'Acme', invoices: [invoice(lateId, '2026-11-01', 'days31to60'), invoice(notDueId, '2026-12-31', 'notDue')], bands: emptyBands(), total: 200 };

const chase = (chasedOn: string, nextChaseOn: string | null): Chase => ({
	id: chasedOn, customerId, chasedOn, method: 'phone', note: '', promisedAmount: null, promisedOn: null, nextChaseOn, invoiceIds: [lateId], chasedByName: 'Jo', recordedAt: `${chasedOn}T09:00:00Z`, invoiceNumbers: ['INV-2']
});
const hold: ChaseHold = { id: 'h', invoiceId: lateId, reason: 'In dispute', heldByName: 'Jo', heldAt: '2026-12-01T09:00:00Z' };

const given = { customerId, chasedOn: today, method: 'email', invoiceIds: [lateId] };

describe('a chase is read against its columns', () => {
	it('reads a chase with nothing optional given', () => {
		expect(readChaseInput(given)).toEqual({ ...given, note: '', promisedAmount: null, promisedOn: null, nextChaseOn: null });
	});

	it('refuses an unknown method, no invoices, a long note and a promise of nothing', () => {
		expect(readChaseInput({ ...given, method: 'fax' })).toBe(chaseRefusals.methodUnknown);
		expect(readChaseInput({ ...given, invoiceIds: [] })).toBe(chaseRefusals.noInvoices);
		expect(readChaseInput({ ...given, note: 'x'.repeat(chaseLimits.longestNote + 1) })).toBe(chaseRefusals.noteTooLong);
		expect(readChaseInput({ ...given, promisedAmount: 0 })).toContain('promisedAmount is above zero');
		expect(readChaseInput({ ...given, nextChaseOn: '2026-02-30' })).toContain('nextChaseOn');
	});
});

describe('where an invoice stands for chasing', () => {
	it('is due when late and never chased, never when not yet due', () => {
		const [late, notDue] = chaseStandingsOf(debts, [], [], today);
		expect(late.isDueToChase).toBe(true);
		expect(notDue.isDueToChase).toBe(false);
	});

	it('waits for the day to chase again set on its latest chase', () => {
		const [waiting] = chaseStandingsOf(debts, [chase('2026-12-01', '2026-12-05'), chase('2026-12-10', '2026-12-17')], [], today);
		expect(waiting).toMatchObject({ lastChasedOn: '2026-12-10', nextChaseOn: '2026-12-17', isDueToChase: false });
	});

	it('is never due while held, and the customer leaves the due list', () => {
		const [held] = chaseStandingsOf(debts, [], [hold], today);
		expect(held.isDueToChase).toBe(false);
		expect(customersDueToChase([debts], [], [hold], today)).toEqual([]);
		expect(customersDueToChase([debts], [], [], today)[0]).toMatchObject({ owed: 100, oldestDueDate: '2026-11-01' });
	});
});

describe('0346 holds the same lists and limits as the door', () => {
	const migration = readFileSync('migrations/0346_books_invoice_chases.sql', 'utf8');

	it('allows the same methods, the same longest note and the same longest reason', () => {
		expect(migration).toContain(`method in (${chaseMethods.map((method) => `'${method}'`).join(', ')})`);
		expect(migration).toContain(`char_length(note) <= ${chaseLimits.longestNote}`);
		expect(migration).toContain(`char_length(reason) between 1 and ${chaseLimits.longestReason}`);
	});
});
