import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { noBillDetails } from '$lib/data/books/suppliers/supplierRegister';
import type { BillStanding } from '$lib/data/books/payables/billStanding';
import type { Payable } from '$lib/data/books/payables/payable';
import { payRunDraftOf, runningTotalsOf } from './payRunDraft';
import { longestPayee, payRunStatuses } from './payRunRules';

const approved: BillStanding = { state: 'approved', approval: { decision: 'approved', reason: '', approverRole: 'director', billFingerprint: 'a'.repeat(64), decidedByName: 'Ann', decidedAt: '2026-12-11T10:00:00Z' } };
const held: BillStanding = { state: 'held', role: 'director', hold: { decision: 'held', reason: 'Wrong hours.', approverRole: 'director', billFingerprint: 'a'.repeat(64), decidedByName: 'Ann', decidedAt: '2026-12-11T10:00:00Z' } };

function bill(expenseId: string, supplier: string, dueOn: string | null, amount: number, standing = approved): Payable {
	return { ...noBillDetails, dueOn, expenseId, expenseDate: '2026-12-01', supplier, description: 'Work', amount, isOverdue: false, standing };
}

const payables = [
	bill('a1', 'Acme', '2026-12-10', 100),
	bill('a2', 'ACME ', '2026-12-15', 50),
	bill('b1', 'Brook', null, 30),
	bill('c1', 'Cole', '2026-12-30', 70),
	bill('d1', 'Dale', '2026-12-05', 20, held),
	bill('e1', 'Eden', '2026-12-05', 40, { state: 'awaiting', role: 'director' })
];

describe('a pay run drawn up for a day', () => {
	it('lists only the approved bills due by the day, by payee, a bill with no due day falling due when it came in', () => {
		const draft = payRunDraftOf(payables, '2026-12-18', new Set());
		expect(draft.payees.map((due) => [due.payee, due.total])).toEqual([['Acme', 150], ['Brook', 30]]);
		expect(draft.total).toBe(180);
	});

	it('leaves out a bill already in a run', () => {
		const draft = payRunDraftOf(payables, '2026-12-18', new Set(['a1']));
		expect(draft.payees.map((due) => due.total)).toEqual([50, 30]);
	});

	it('keeps running totals of what the ticked payees are paid and what is left to pay', () => {
		const draft = payRunDraftOf(payables, '2026-12-18', new Set());
		expect(runningTotalsOf(draft, ['acme'])).toEqual({ paid: 150, leftToPay: 30 });
		expect(runningTotalsOf(draft, [])).toEqual({ paid: 0, leftToPay: 180 });
	});
});

describe('0343 holds the same lists and limits as the door', () => {
	const migration = readFileSync('migrations/0343_books_pay_runs.sql', 'utf8');

	it('allows the same statuses and the same longest payee', () => {
		expect(migration).toContain(`status in (${payRunStatuses.map((status) => `'${status}'`).join(', ')})`);
		expect(migration).toContain(`char_length(payee) between 1 and ${longestPayee}`);
	});
});

describe('0344 keeps who approved a run and when', () => {
	const migration = readFileSync('migrations/0344_books_pay_run_approvals.sql', 'utf8');

	it('adds the approver, their name and the time to the runs', () => {
		['approved_by uuid', 'approved_by_name text', 'approved_at timestamptz'].forEach((column) => expect(migration).toContain(`add column if not exists ${column}`));
	});
});
