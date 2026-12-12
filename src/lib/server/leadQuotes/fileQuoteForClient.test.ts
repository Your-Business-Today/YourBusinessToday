import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const world = vi.hoisted(() => ({ keptBy: 'harbour', filed: [] as unknown[] }));
const incomeAccountId = '22222222-2222-4222-8222-222222222222';
const otherAccountId = '33333333-3333-4333-8333-333333333333';

vi.mock('$lib/server/clients/getClient', () => ({ getClient: async (_: unknown, id: string) => ({ id, name: 'Elm Row', keptByOrganisationId: world.keptBy }) }));
vi.mock('$lib/server/organisations/findVatSetup', () => ({ findVatSetup: async () => ({ isVatRegistered: true, vatNumber: 'GB123456789', defaultVatRate: 'standard' }) }));
vi.mock('$lib/server/books/chartOfAccounts', () => ({
	findChartOfAccounts: async () => ({ accounts: [{ id: incomeAccountId, code: '4000', name: 'Sales', accountType: 'income', isSystem: false, isArchived: false }], costCentres: [] })
}));
vi.mock('./fileLeadQuote', () => ({ fileLeadQuote: async (_: unknown, quote: unknown) => (world.filed.push(quote), 3) }));
vi.mock('./sending/withdrawEarlierQuoteLinks', () => ({ withdrawEarlierQuoteLinks: async () => 1 }));

const { fileQuoteForClient, noSuchQuotedCompany } = await import('./fileQuoteForClient');

const service = {} as SupabaseClient;
const clientId = '11111111-1111-4111-8111-111111111111';
const quote = { clientId, title: 'Portal', preparedOn: '2026-12-12', lines: [{ name: 'Set-up', feeBasis: 'fixed', quantity: 1, unitPrice: 2500, incomeAccountId }] };

describe('filing a quote for a company on the register', () => {
	beforeEach(() => {
		world.keptBy = 'harbour';
		world.filed = [];
	});

	it("files the next version with the organisation's default VAT on each line", async () => {
		expect(await fileQuoteForClient(service, 'harbour', quote, 'sam')).toEqual({ clientName: 'Elm Row', version: 3, title: 'Portal', lineCount: 1, withdrawnCount: 1 });
		expect(world.filed).toEqual([expect.objectContaining({ lines: [expect.objectContaining({ feeAmount: 2500, vatRate: 'standard', vatPercent: 20 })] })]);
	});

	it("refuses a company kept on another organisation's register, and an account outside the seller's books", async () => {
		world.keptBy = 'elsewhere';
		expect(await fileQuoteForClient(service, 'harbour', quote, 'sam')).toBe(noSuchQuotedCompany);
		world.keptBy = 'harbour';
		const foreign = { ...quote, lines: [{ ...quote.lines[0], incomeAccountId: otherAccountId }] };
		expect(await fileQuoteForClient(service, 'harbour', foreign, 'sam')).toContain('not an income account in these books');
		expect(world.filed).toEqual([]);
	});
});
