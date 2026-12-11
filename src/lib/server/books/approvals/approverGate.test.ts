import { describe, expect, it, vi } from 'vitest';
import { approvalRefusals, notTheApproverRefusal } from '$lib/data/books/approvals/approvalRefusals';
import type { SupabaseClient } from '@supabase/supabase-js';

const world = vi.hoisted(() => ({ role: 'director', holders: ['ann'] as string[] }));

vi.mock('$lib/server/books/approvers/chosenApprovers', () => ({ readChosenApprovers: async () => ({ invoice: world.role, bill: 'nobody' }) }));
vi.mock('./holdsApproverRole', () => ({ holdsApproverRole: async (_supabase: unknown, holder: { accountId: string }) => world.holders.includes(holder.accountId) }));
vi.mock('$lib/server/auth/getDisplayNameOf', () => ({ getDisplayNameOf: async () => 'Ann Lee' }));

const { passApproverGate } = await import('./approverGate');

const supabase = {} as SupabaseClient;
const asked = { organisationId: 'harbour', recordId: 'invoice', decision: 'approved', reason: '', accountId: 'ann' } as const;

describe('the gate every approval passes, on the site and the connector alike', () => {
	it('lets through the person who holds the approving role, under that role and their name', async () => {
		world.role = 'director';
		await expect(passApproverGate(supabase, asked, 'invoice')).resolves.toEqual({ role: 'director', name: 'Ann Lee' });
	});

	it('refuses anyone who does not hold the role', async () => {
		world.role = 'director';
		await expect(passApproverGate(supabase, { ...asked, accountId: 'bob' }, 'invoice')).rejects.toThrow(notTheApproverRefusal('director'));
	});

	it('refuses a decision where the organisation needs nobody to approve', async () => {
		world.role = 'nobody';
		await expect(passApproverGate(supabase, asked, 'invoice')).rejects.toThrow(approvalRefusals.needsNoApproval);
	});

	it('refuses to send back without a reason', async () => {
		world.role = 'director';
		await expect(passApproverGate(supabase, { ...asked, decision: 'sent_back' }, 'invoice')).rejects.toThrow(approvalRefusals.reasonMissing);
	});
});
