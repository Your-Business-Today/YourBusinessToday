import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { madeUpFacts } from '$lib/data/books/hmrc/hmrcFacts.fixture';

const environment: Record<string, string> = {};
const kept = vi.fn();

vi.mock('$env/dynamic/private', () => ({ env: environment }));
vi.mock('$lib/server/organisations/findVatSetup', () => ({ findVatSetup: async () => ({ vatNumber: '123456789' }) }));
vi.mock('./hmrcConnections', () => ({ freshHmrcTokens: async () => ({ accessToken: 'made-up-access' }) }));
vi.mock('./vatBalances', () => ({ keepVatBalances: kept }));

const { readVatBalancesFromHmrc } = await import('./readVatBalancesFromHmrc');

const supabase = {} as SupabaseClient;
const organisationId = 'd5c6c8be-4751-405a-a25d-145b8dda9539';
const liability = { taxPeriod: { from: '2026-07-01', to: '2026-09-30' }, type: 'VAT Return Debit Charge', originalAmount: 100, outstandingAmount: 100, due: '2026-11-07' };
const answerTo = (address: string) =>
	address.includes('/liabilities?')
		? new Response(JSON.stringify({ liabilities: [liability] }))
		: new Response(JSON.stringify({ code: 'NOT_FOUND', message: 'The remote endpoint has indicated that no data can be found' }), { status: 404 });

describe("reading what a company owes and has paid for VAT from HMRC", () => {
	const fetched = vi.fn();

	beforeEach(() => {
		Object.assign(environment, { HMRC_CLIENT_ID: 'made-up-id', HMRC_CLIENT_SECRET: 'made-up-secret' });
		fetched.mockImplementation(async (address: string) => answerTo(address));
		vi.stubGlobal('fetch', fetched);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		vi.clearAllMocks();
	});

	it("keeps HMRC's liabilities for the year to today, and no payments where HMRC finds none", async () => {
		const balances = await readVatBalancesFromHmrc(supabase, organisationId, madeUpFacts, '2026-12-17');
		const { calls } = fetched.mock;
		const [address] = calls[0];
		expect(address).toBe('https://test-api.service.hmrc.gov.uk/organisations/vat/123456789/liabilities?from=2025-12-17&to=2026-12-17');
		const expected = { periodFrom: '2026-07-01', periodTo: '2026-09-30', chargeType: liability.type, originalAmount: 100, outstandingAmount: 100, dueOn: '2026-11-07' };
		expect(balances).toEqual({ liabilities: [expected], payments: [] });
		expect(kept).toHaveBeenCalledWith(supabase, organisationId, balances);
	});

	it('keeps nothing when HMRC gives a liability that cannot be kept', async () => {
		fetched.mockImplementation(async () => new Response(JSON.stringify({ liabilities: [{ type: 'VAT Return Debit Charge' }] })));
		await expect(readVatBalancesFromHmrc(supabase, organisationId, madeUpFacts, '2026-12-17')).rejects.toThrow('tax period');
		expect(kept).not.toHaveBeenCalled();
	});
});
