import { beforeEach, describe, expect, it, vi } from 'vitest';
import { parseLeadMaterialCounts } from '$lib/data/leadNo/leadMaterial';
import type { LeadDataDeletion } from '$lib/data/leadNo/leadDataDeletion';
import type { SupabaseClient } from '@supabase/supabase-js';

const held = vi.hoisted(() => ({
	emails: [] as Record<string, unknown>[],
	delivery: 'sent',
	contacts: [] as { email: string }[],
	updates: [] as Record<string, unknown>[]
}));

vi.mock('$lib/server/email/sendTransactionalEmail', () => ({
	sendTransactionalEmail: async (email: Record<string, unknown>) => (held.emails.push(email), held.delivery)
}));
vi.mock('$lib/server/clients/getContactsForClient', () => ({ getContactsForClient: async () => held.contacts }));

const { sendDeletionCertificate } = await import('./sendDeletionCertificate');

const updatesKept = {
	from: () => ({ update: (row: Record<string, unknown>) => ({ eq: async () => (held.updates.push(row), { error: null }) }) })
} as unknown as SupabaseClient;

const deletion: LeadDataDeletion = {
	id: 'deletion-1',
	clientId: 'client-alder',
	clientName: 'Alder & Finch Joinery',
	route: 'told_us_no',
	decidedOn: '2026-11-01',
	deleteBy: '2026-12-01',
	cleared: parseLeadMaterialCounts({ brainPages: 12 }),
	certificate: 'Certificate of deletion: Alder & Finch Joinery\n\nAlder & Finch Joinery told us No.\n\nDeleted: 12 pages.',
	deletedAt: '2026-11-20T09:00:00Z',
	certificateSent: null
};

describe('the certificate of deletion is sent to the lead, as its first terms promise', () => {
	beforeEach(() => {
		held.emails = [];
		held.updates = [];
		held.delivery = 'sent';
		held.contacts = [{ email: '' }, { email: 'owner@alderandfinch.example' }];
	});

	it('emails the first contact with an address, copied to consulting@, and keeps where it went', async () => {
		const sent = await sendDeletionCertificate(updatesKept, deletion);
		expect(sent?.to).toBe('owner@alderandfinch.example');
		expect(held.emails).toMatchObject([
			{ to: 'owner@alderandfinch.example', subject: 'Certificate of deletion: Alder & Finch Joinery', bcc: 'consulting@yourbusiness.today', text: deletion.certificate }
		]);
		expect(held.updates).toMatchObject([{ certificate_sent_to: 'owner@alderandfinch.example' }]);
	});

	it('sends nothing and keeps nothing when no contact has an email', async () => {
		held.contacts = [{ email: ' ' }];
		expect(await sendDeletionCertificate(updatesKept, deletion)).toBeNull();
		expect(held.emails).toEqual([]);
		expect(held.updates).toEqual([]);
	});

	it('keeps it as unsent when the email fails', async () => {
		held.delivery = 'failed';
		expect(await sendDeletionCertificate(updatesKept, deletion)).toBeNull();
		expect(held.updates).toEqual([]);
	});
});
