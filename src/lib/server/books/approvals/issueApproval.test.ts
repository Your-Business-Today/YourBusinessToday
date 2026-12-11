import { describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { InvoiceInFull } from '$lib/server/books/invoices';

const world = vi.hoisted(() => ({ standing: { state: 'awaiting', role: 'manager', sentBack: null } as unknown }));

vi.mock('./approvalStandings', () => ({ readInvoiceStanding: async () => world.standing }));

const { refuseUnapprovedIssue } = await import('./issueApproval');

const invoice = { id: 'draft' } as InvoiceInFull;

describe('issuing a draft that waits for its approval', () => {
	it('is refused, saying who must approve it', async () => {
		world.standing = { state: 'awaiting', role: 'manager', sentBack: null };
		await expect(refuseUnapprovedIssue({} as SupabaseClient, 'harbour', invoice)).rejects.toThrow(
			'Awaiting approval by a manager of the organisation; issuing is refused until then.'
		);
	});

	it('goes ahead once no approval is needed', async () => {
		world.standing = { state: 'not_needed' };
		await expect(refuseUnapprovedIssue({} as SupabaseClient, 'harbour', invoice)).resolves.toBeUndefined();
	});
});
