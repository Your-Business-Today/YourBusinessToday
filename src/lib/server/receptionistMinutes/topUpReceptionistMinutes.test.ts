import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { ledgerTables } from '$lib/server/mcp/actions/booksLedgerDatabase.fixture';
import { today } from '$lib/server/mcp/actions/booksBillingScheduleWorld.fixture';
import { setUpOrganisationBilling } from '$lib/server/books/organisationBilling/organisationBillingWrites';
import {
	billingService,
	clientOrganisation,
	clientOrganisationId,
	feesId,
	holdBooksAndClient,
	monthlyFees,
	sevenLines
} from '$lib/server/books/organisationBilling/organisationBillingWorld.fixture';
import { topUpReceptionistMinutes } from './topUpReceptionistMinutes';

const service = billingService as unknown as SupabaseClient;
const staffAccountId = '00000000-0000-4000-8000-0000000057a1';
const minutesLine = { description: 'Receptionist minutes', quantity: '500', unitPrice: '0.20', incomeAccountId: feesId, costCentreId: null, buysReceptionistMinutes: true };

function heldEntries(): Record<string, unknown>[] {
	return ledgerTables.receptionist_minute_entries ?? [];
}

describe('a one-off top-up of receptionist minutes', () => {
	beforeEach(() => {
		vi.useFakeTimers();
		vi.setSystemTime(today);
		holdBooksAndClient();
		ledgerTables.receptionist_minute_entries = [];
	});

	afterEach(() => vi.useRealTimers());

	it("adds the minutes and drafts their own invoice at the schedule's price per minute", async () => {
		await setUpOrganisationBilling(service, clientOrganisation, { ...monthlyFees, lines: [...sevenLines, minutesLine] });
		const topUp = await topUpReceptionistMinutes(service, clientOrganisation, { minutes: 200 }, staffAccountId);
		expect(heldEntries()).toMatchObject([{ organisation_id: clientOrganisationId, kind: 'top_up', minutes: 200, invoice_id: topUp.invoiceId, recorded_by: staffAccountId }]);
		const invoice = ledgerTables.books_invoices.find((row) => row.id === topUp.invoiceId);
		expect(invoice).toMatchObject({ status: 'draft', reference: 'Receptionist minutes top-up' });
		const lines = ledgerTables.books_invoice_lines.filter((row) => row.invoice_id === topUp.invoiceId);
		expect(lines).toMatchObject([{ quantity: 200, unit_price: 0.2, income_account_id: feesId }]);
	});

	it('is refused by name while no schedule line sets the price per minute, drafting nothing', async () => {
		await setUpOrganisationBilling(service, clientOrganisation, monthlyFees);
		await expect(topUpReceptionistMinutes(service, clientOrganisation, { minutes: 200 }, staffAccountId)).rejects.toThrow("Nothing sets Prentice's price per minute yet");
		expect(ledgerTables.books_invoices).toEqual([]);
		expect(heldEntries()).toEqual([]);
	});

	it('is refused by name for part of a minute', async () => {
		await setUpOrganisationBilling(service, clientOrganisation, { ...monthlyFees, lines: [...sevenLines, minutesLine] });
		await expect(topUpReceptionistMinutes(service, clientOrganisation, { minutes: '1.5' }, staffAccountId)).rejects.toThrow('minutes is a whole number of minutes');
		expect(ledgerTables.books_invoices).toEqual([]);
	});
});
