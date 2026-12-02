import { readFileSync } from 'node:fs';
import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

const scheduleFour = readFileSync('src/lib/server/clientDocuments/documents/exit-and-continuity.md', 'utf8');

const world = vi.hoisted(() => ({ signed: null as unknown, contact: null as unknown }));

vi.mock('./signedExitSchedule', () => ({ readSignedExitSchedule: async () => world.signed }));
vi.mock('$lib/server/clients/getContactsForClient', () => ({ getClientContact: async () => world.contact }));

const { draftServiceEndConfirmation } = await import('./draftServiceEndConfirmation');

const service = {} as SupabaseClient;
const prentice = { id: 'org-client', name: 'Prentice Glass' } as Organisation;
const ending = { endsOn: '2026-12-31', noticeOn: '2026-11-30', lastInvoiceOn: '2026-12-01' };
const jo = { id: 'contact-jo', name: 'Jo Prentice', email: 'jo@prentice.example' };

describe('drafting the end-of-service confirmation', () => {
	beforeEach(() => {
		world.signed = { text: scheduleFour, signerContactId: jo.id, packSentToContactId: null };
		world.contact = jo;
	});

	it('works every date out from the signed schedule and addresses the director who signed it', async () => {
		const drafted = await draftServiceEndConfirmation(service, prentice, ending);
		expect(drafted).toMatchObject({
			state: 'drafted',
			final_export_by: '2027-01-15',
			deletion_on: '2027-02-14',
			accounts_close_on: '2027-01-30',
			recipient_email: jo.email,
			subject: 'Your Business Today: confirmation that your service ends on 31 December 2026'
		});
	});

	it('is held for staff when no countersigned contract is on file', async () => {
		world.signed = 'No countersigned contract with a Schedule 4 (Exit and Continuity) is on file.';
		expect(await draftServiceEndConfirmation(service, prentice, ending)).toEqual({ state: 'held', held_reason: world.signed });
	});

	it('is held for staff when nobody who signed has an email address', async () => {
		world.contact = { ...jo, email: '' };
		const drafted = await draftServiceEndConfirmation(service, prentice, ending);
		expect(drafted.state).toBe('held');
		expect(drafted.held_reason).toContain('no one to send it to');
	});
});
