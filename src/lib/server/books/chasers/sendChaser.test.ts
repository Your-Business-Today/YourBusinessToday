import { describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { chaserRefusals } from '$lib/data/books/chasers/chaserRules';

const draftId = '00000000-0000-4000-8000-000000000347';

const world = vi.hoisted(() => ({
	status: 'drafted',
	owed: ['a1', 'b1'] as string[],
	delivery: 'sent',
	emails: [] as Record<string, unknown>[],
	kept: [] as Record<string, unknown>[]
}));

vi.mock('$lib/server/books/chases/invoicePrefix', () => ({ findInvoicePrefix: async () => 'INV' }));
vi.mock('./chaserRecords', () => ({
	findChaserDrafts: async () => [
		{ id: draftId, customerId: 'c1', sendTo: 'jo@acme.example', subject: 'Payment due', body: 'Please pay.', nextChaseOn: '2026-12-18', status: world.status, invoiceIds: ['a1', 'b1'], invoiceNumbers: [], draftedByName: 'Ann', draftedAt: '' }
	]
}));
vi.mock('$lib/server/books/agedDebts/readCustomerStatement', () => ({
	readCustomerStatement: async () => ({
		asAt: '2026-12-11',
		seller: { name: 'Harbour Ltd', address: '', email: 'accounts@harbour.example', facts: [] },
		debts: { customerName: 'Acme', invoices: world.owed.map((invoiceId) => ({ invoiceId })) }
	})
}));
vi.mock('$lib/server/books/agedDebts/customerStatementAttachment', () => ({ customerStatementAttachmentOf: async () => ({ filename: 'Statement.pdf', content: '' }) }));
vi.mock('$lib/server/email/sendTransactionalEmail', () => ({ sendTransactionalEmail: async (email: Record<string, unknown>) => (world.emails.push(email), world.delivery) }));
vi.mock('$lib/server/mailHandles/mailHandleRecord', () => ({ readMailHandle: async () => null }));
vi.mock('./keepSentChaser', () => ({ keepSentChaser: async (_s: unknown, sent: Record<string, unknown>) => world.kept.push(sent) }));
vi.mock('$lib/server/auth/getDisplayNameOf', () => ({ getDisplayNameOf: async () => 'Ann Lee' }));

const { sendChaser } = await import('./sendChaser');

const supabase = {} as SupabaseClient;
const asked = { organisationId: 'harbour', draftId, accountId: 'ann' };

function freshWorld(changes: Partial<typeof world>) {
	Object.assign(world, { status: 'drafted', owed: ['a1', 'b1'], delivery: 'sent', emails: [], kept: [] }, changes);
}

describe('sending a drafted chaser', () => {
	it('emails it in the seller’s name with the statement, then keeps it on the register against the invoices still owed', async () => {
		freshWorld({ owed: ['a1'] });
		await expect(sendChaser(supabase, asked)).resolves.toMatchObject({ delivery: 'sent', sentTo: 'jo@acme.example', copiedTo: 'accounts@harbour.example' });
		expect(world.emails[0]).toMatchObject({ from: expect.stringContaining('Harbour Ltd via'), text: 'Please pay.', replyTo: 'accounts@harbour.example' });
		expect(world.kept[0]).toMatchObject({ stillOwed: ['a1'], chasedOn: '2026-12-11', sentByName: 'Ann Lee' });
	});

	it('keeps nothing on the register when the email did not go', async () => {
		freshWorld({ delivery: 'failed' });
		await expect(sendChaser(supabase, asked)).resolves.toMatchObject({ delivery: 'failed' });
		expect(world.kept).toEqual([]);
	});

	it('refuses a chaser already sent, and one whose invoices are all paid', async () => {
		freshWorld({ status: 'sent' });
		await expect(sendChaser(supabase, asked)).rejects.toThrow(chaserRefusals.notDrafted);
		freshWorld({ owed: [] });
		await expect(sendChaser(supabase, asked)).rejects.toThrow(chaserRefusals.nothingStillOwed);
		expect(world.emails).toEqual([]);
	});
});
