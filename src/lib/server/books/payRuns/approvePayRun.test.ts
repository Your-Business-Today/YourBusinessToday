import { describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { billChangedRefusal, payRunRefusals } from '$lib/data/books/payRuns/payRunRules';

const runId = '00000000-0000-4000-8000-000000000344';
const bill = (id: string, payee: string, amount: number) => ({ expenseId: id, payee, amount });

const world = vi.hoisted(() => ({
	directors: ['ann'] as string[],
	status: 'drawn_up',
	costs: [] as { id: string; amount: number; paidOn: string | null }[],
	paid: [] as { expenseId: string; paidOn: string }[],
	approvals: [] as Record<string, unknown>[]
}));

vi.mock('./payRunRecords', () => ({
	payRunsTable: 'books_pay_runs',
	findPayRun: async () => ({ id: runId, payOn: '2026-12-18', status: world.status, bills: [bill('a1', 'Acme', 100), bill('b1', 'Brook', 30)], billCount: 2 })
}));
vi.mock('$lib/server/books/approvals/holdsApproverRole', () => ({
	holdsApproverRole: async (_supabase: unknown, holder: { accountId: string }) => world.directors.includes(holder.accountId)
}));
vi.mock('$lib/server/books/expenses', () => ({ findExpenses: async () => world.costs }));
vi.mock('$lib/server/books/payExpense', () => ({ payExpense: async (_s: unknown, _o: unknown, fields: { expenseId: string; paidOn: string }) => world.paid.push(fields) }));
vi.mock('$lib/server/auth/getDisplayNameOf', () => ({ getDisplayNameOf: async () => 'Ann Lee' }));

const { approvePayRun } = await import('./approvePayRun');

const updating = { eq: () => updating, then: (done: (answer: { error: null }) => void) => done({ error: null }) };
const supabase = { from: () => ({ update: (row: Record<string, unknown>) => (world.approvals.push(row), updating) }) } as unknown as SupabaseClient;
const asked = { organisationId: 'harbour', payRunId: runId, accountId: 'ann' };

function freshWorld(costs: typeof world.costs, status = 'drawn_up') {
	Object.assign(world, { costs, status, paid: [], approvals: [] });
}

describe('a director approving a pay run', () => {
	it('keeps the run approved with their name, then marks each bill paid on the run’s day', async () => {
		freshWorld([{ id: 'a1', amount: 100, paidOn: null }, { id: 'b1', amount: 30, paidOn: null }]);
		await expect(approvePayRun(supabase, asked)).resolves.toMatchObject({ paidNow: 2, paidBefore: 0 });
		expect(world.approvals).toEqual([expect.objectContaining({ status: 'approved', approved_by: 'ann', approved_by_name: 'Ann Lee' })]);
		expect(world.paid).toEqual([{ expenseId: 'a1', paidOn: '2026-12-18' }, { expenseId: 'b1', paidOn: '2026-12-18' }]);
	});

	it('finishes a run approved before by paying only what is still unpaid', async () => {
		freshWorld([{ id: 'a1', amount: 100, paidOn: '2026-12-18' }, { id: 'b1', amount: 30, paidOn: null }], 'approved');
		await expect(approvePayRun(supabase, asked)).resolves.toMatchObject({ paidNow: 1, paidBefore: 1 });
		expect(world.approvals).toEqual([]);
	});

	it('refuses anyone who is not a sitting director, and pays nothing', async () => {
		freshWorld([{ id: 'a1', amount: 100, paidOn: null }, { id: 'b1', amount: 30, paidOn: null }]);
		await expect(approvePayRun(supabase, { ...asked, accountId: 'bob' })).rejects.toThrow(payRunRefusals.notADirector);
		expect(world.paid).toEqual([]);
	});

	it('refuses a run whose bill changed since it was drawn up, or a withdrawn run', async () => {
		freshWorld([{ id: 'a1', amount: 120, paidOn: null }, { id: 'b1', amount: 30, paidOn: null }]);
		await expect(approvePayRun(supabase, asked)).rejects.toThrow(billChangedRefusal('Acme'));
		freshWorld([], 'withdrawn');
		await expect(approvePayRun(supabase, asked)).rejects.toThrow(payRunRefusals.withdrawnRun);
	});
});
