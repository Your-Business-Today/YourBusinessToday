import { beforeEach, describe, expect, it } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { ledgerTables } from '$lib/server/mcp/actions/booksLedgerDatabase.fixture';
import {
	billingService,
	clientOrganisation,
	clientOrganisationId,
	holdBooksAndClient
} from '$lib/server/books/organisationBilling/organisationBillingWorld.fixture';
import { grantReceptionistMinutes } from './grantReceptionistMinutes';

const service = billingService as unknown as SupabaseClient;
const staffAccountId = '00000000-0000-4000-8000-0000000057a1';
const longReason = 'x'.repeat(201);

function heldEntries(): Record<string, unknown>[] {
	return ledgerTables.receptionist_minute_entries ?? [];
}

describe('receptionist minutes given free by staff', () => {
	beforeEach(() => {
		holdBooksAndClient();
		ledgerTables.receptionist_minute_entries = [];
	});

	it('adds the minutes with their reason and invoices nothing, even with no billing schedule', async () => {
		const given = await grantReceptionistMinutes(service, clientOrganisation, { minutes: 300, reason: 'Jewel group line' }, staffAccountId);
		expect(given).toBe(300);
		expect(heldEntries()).toMatchObject([
			{ organisation_id: clientOrganisationId, kind: 'granted', minutes: 300, reason: 'Jewel group line', recorded_by: staffAccountId }
		]);
		expect(ledgerTables.books_invoices).toEqual([]);
	});

	it.each([
		['no reason', { minutes: 300, reason: '  ' }, 'reason'],
		['a reason too long', { minutes: 300, reason: longReason }, '200'],
		['part of a minute', { minutes: '2.5', reason: 'Trial' }, 'whole number']
	])('is refused by name for %s, writing nothing', async (_case, fields, named) => {
		await expect(grantReceptionistMinutes(service, clientOrganisation, fields, staffAccountId)).rejects.toThrow(named);
		expect(heldEntries()).toEqual([]);
	});
});
