import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const world = vi.hoisted(() => ({ rows: [] as Record<string, unknown>[], emails: [] as Record<string, unknown>[], delivery: 'sent', closed: [] as string[] }));

const dates = { endsOn: '2026-12-31', noticeOn: '2026-12-01', lastInvoiceOn: '2026-12-01', exportUntil: '2027-01-30', finalExportBy: '2027-01-15', deletionOn: '2027-02-14', accountsCloseOn: '2027-01-30', deletionDaysAfterExport: 30 };
const confirmation = { id: 'confirmation-1', organisationId: 'org-client', endsOn: dates.endsOn, state: 'sent', heldReason: '', dates, recipient: { contactId: 'contact-jo', name: 'Jo Prentice', email: 'jo@prentice.example' }, email: null, recordedAt: '', sentAt: '' };

vi.mock('../serviceEndConfirmations', () => ({ readServiceEndConfirmation: async () => confirmation }));
vi.mock('$lib/server/organisations/getOrganisation', () => ({ getOrganisation: async () => ({ id: 'org-client', name: 'Prentice Glass' }) }));
vi.mock('$lib/server/email/sendTransactionalEmail', () => ({ sendTransactionalEmail: async (email: Record<string, unknown>) => (world.emails.push(email), world.delivery) }));
vi.mock('./closePortalAccounts', () => ({ closePortalAccounts: async (_service: unknown, organisationId: string) => (world.closed.push(organisationId), 'one portal account closed: Jo Prentice <jo@prentice.example>.') }));
vi.mock('./exitSteps', () => ({ readExitStepsOf: async () => [] }));

const { takeExitStep } = await import('./takeExitStep');

function rowWithId(id: string): Record<string, unknown> {
	const rows = world.rows;
	return rows.find((row) => row.id === id) ?? {};
}

function stepsService(): SupabaseClient {
	const table = {
		insert: (row: Record<string, unknown>) => {
			const rows = world.rows;
			const isTaken = rows.some((kept) => kept.kind === row.kind);
			const kept = { id: `step-${rows.length + 1}`, sent_at: null, ...row };
			if (!isTaken) rows.push(kept);
			const answer = isTaken ? { data: null, error: { code: '23505' } } : { data: kept, error: null };
			return { select: () => ({ single: async () => answer }) };
		},
		update: (changes: Record<string, unknown>) => ({ eq: async (_column: string, id: string) => (Object.assign(rowWithId(id), changes), { error: null }) }),
		delete: () => ({ eq: async (_column: string, id: string) => ((world.rows = world.rows.filter((row) => row.id !== id)), { error: null }) })
	};
	return { from: () => table } as unknown as SupabaseClient;
}

const order = (kind: string, today: string, detail = '') => ({ confirmationId: confirmation.id, kind: kind as 'final_export', detail, takenBy: 'account-jeremy', today });

describe('taking a step of a client exit', () => {
	beforeEach(() => {
		world.rows = [];
		world.emails = [];
		world.closed = [];
		world.delivery = 'sent';
	});

	it('emails where the final export is, copied to consulting@, and keeps it as sent', async () => {
		const taking = await takeExitStep(stepsService(), order('final_export', '2027-01-12', 'https://files.example/export'));
		expect(taking.isTaken).toBe(true);
		expect(world.emails).toMatchObject([{ to: 'jo@prentice.example', subject: 'Your Business Today: your final export for Prentice Glass', bcc: 'consulting@yourbusiness.today' }]);
		expect(world.rows[0]).toMatchObject({ kind: 'final_export', done_on: '2027-01-12', done_by: 'account-jeremy', detail: 'https://files.example/export' });
		expect(world.rows[0].sent_at).not.toBeNull();
	});

	it('keeps no record when the email fails, so it can be tried again', async () => {
		world.delivery = 'failed';
		const taking = await takeExitStep(stepsService(), order('final_export', '2027-01-12', 'https://files.example/export'));
		expect(taking).toEqual({ isTaken: false, reason: 'The email could not be sent, so the step is not recorded. Try again later.' });
		expect(world.rows).toEqual([]);
	});

	it('closes the accounts on their day, keeps who was taken off, and sends no email', async () => {
		const taking = await takeExitStep(stepsService(), order('accounts_closed', '2027-01-30'));
		expect(taking.isTaken).toBe(true);
		expect(world.closed).toEqual(['org-client']);
		expect(world.rows[0]).toMatchObject({ kind: 'accounts_closed', detail: 'one portal account closed: Jo Prentice <jo@prentice.example>.', subject: null });
		expect(world.emails).toEqual([]);
	});

	it('never takes the same step twice', async () => {
		await takeExitStep(stepsService(), order('export_reminder', '2027-01-20'));
		const second = await takeExitStep(stepsService(), order('export_reminder', '2027-01-20'));
		expect(second).toEqual({ isTaken: false, reason: 'It has already been done.' });
		expect(world.emails).toHaveLength(1);
	});
});
