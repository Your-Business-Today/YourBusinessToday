import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { quoteRequestWith } from '$lib/data/quotes/quoteSentRequest.fixture';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { raiseInvoiceFromQuote } from './raiseInvoiceFromQuote';

const world = vi.hoisted(() => ({
	request: null as unknown,
	invoicing: null as unknown,
	claimed: [] as unknown[],
	released: [] as string[],
	raising: null as null | (() => Promise<unknown>)
}));

const price = { quantity: 1, unitPrice: 2500, discountPercent: 0, incomeAccountId: 'sales', costCentreId: null };
const setUp = { name: 'Set-up', delivers: '', timing: '', feeBasis: 'fixed', feeAmount: 2500, feeNote: '', price, vatRate: 'standard', vatPercent: 20 };

vi.mock('../readLeadQuote', () => ({ readLeadQuote: async () => ({ id: 'quote-2', version: 2, title: 'Portal', lines: world.raising === null ? [] : [setUp] }) }));
vi.mock('../sending/quoteSendingRecords', () => ({ findQuoteSending: async () => (world.request === null ? null : { request: world.request }) }));
vi.mock('$lib/server/documentSigning/signingCommands', () => ({ ukToday: () => '2026-12-12' }));
vi.mock('./quoteInvoicingRecords', () => ({ findQuoteInvoicing: async () => world.invoicing, isNothingRaised: (invoicing: unknown) => invoicing === null }));
vi.mock('./quoteInvoicingClaims', () => ({
	claimQuoteInvoicing: async (_: unknown, claim: unknown) => (world.claimed.push(claim), 'claim'),
	releaseQuoteInvoicing: async (_: unknown, id: string) => world.released.push(id)
}));
vi.mock('./raiseQuoteBilling', () => ({ raiseQuoteBilling: async () => (world.raising as () => Promise<unknown>)() }));

const asked = { supabase: {} as SupabaseClient, organisationId: 'harbour', client: { id: 'elm', name: 'Elm Row' } as never, raisedBy: 'sam' };
const signed = quoteRequestWith({ signedAt: '2026-12-10T15:00:00Z' });

beforeEach(() => {
	world.request = signed;
	world.invoicing = null;
	world.claimed = [];
	world.released = [];
	world.raising = async () => ({ invoiceId: 'invoice', scheduleIds: [] });
});

describe('raising the billing of an accepted quote', () => {
	it('claims the version and raises its invoice', async () => {
		expect(await raiseInvoiceFromQuote(asked, {})).toEqual({ invoiceId: 'invoice', scheduleIds: [], version: 2, notRaised: [] });
		expect(world.claimed).toEqual([{ leadQuoteId: 'quote-2', organisationId: 'harbour', raisedBy: 'sam' }]);
	});

	it('raises nothing from a version the customer has not signed', async () => {
		world.request = quoteRequestWith();
		expect(await raiseInvoiceFromQuote(asked, {})).toMatch(/^Version 2 is not accepted: it stands sent/);
		world.request = null;
		expect(await raiseInvoiceFromQuote(asked, {})).toMatch(/it stands draft/);
		expect(world.claimed).toEqual([]);
	});

	it('raises a version once', async () => {
		world.invoicing = { invoiceId: 'invoice', invoiceNumber: 12, schedules: [], raisedAt: '2026-12-10T15:00:00Z' };
		expect(await raiseInvoiceFromQuote(asked, {})).toBe('Version 2 raised its billing already, and a version raises it once. Its draft invoice is number 12.');
	});

	it('refuses an income account that is not a record id, and gives up the claim when the Books refuse before anything is made', async () => {
		expect(await raiseInvoiceFromQuote(asked, { incomeAccountId: 'sales' })).toMatch(/^incomeAccountId is an income account/);
		world.raising = async () => {
			throw new BooksRefusal('No customer could be added.');
		};
		expect(await raiseInvoiceFromQuote(asked, {})).toBe('No customer could be added.');
		expect(world.released).toEqual(['claim']);
	});
});
