import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { madeUpFacts } from '$lib/data/books/hmrc/hmrcFacts.fixture';

const environment: Record<string, string> = {};
const kept = vi.fn();
const vatSetup = { isVatRegistered: true, vatNumber: 'GB 123 4567 89', defaultVatRate: 'standard' };
const signedInTokens = { accessToken: 'made-up-access', refreshToken: 'made-up-refresh', expiresAt: '2099-01-01T00:00:00Z' };
let tokens: typeof signedInTokens | null = signedInTokens;

vi.mock('$env/dynamic/private', () => ({ env: environment }));
vi.mock('$lib/server/organisations/findVatSetup', () => ({ findVatSetup: async () => vatSetup }));
vi.mock('./hmrcConnections', () => ({ freshHmrcTokens: async () => tokens }));
vi.mock('./vatObligations', () => ({ keepVatObligations: kept }));

const { readVatObligationsFromHmrc } = await import('./readVatObligationsFromHmrc');

const supabase = {} as SupabaseClient;
const organisationId = 'd5c6c8be-4751-405a-a25d-145b8dda9539';
const hmrcAnswer = {
	obligations: [
		{ periodKey: '26A1', start: '2026-01-01', end: '2026-03-31', due: '2026-05-07', status: 'F', received: '2026-04-30' },
		{ periodKey: '26A2', start: '2026-04-01', end: '2026-06-30', due: '2026-08-07', status: 'O' }
	]
};

describe("reading a company's VAT obligations from HMRC", () => {
	const fetched = vi.fn();

	beforeEach(() => {
		Object.assign(environment, { HMRC_CLIENT_ID: 'made-up-id', HMRC_CLIENT_SECRET: 'made-up-secret' });
		tokens = signedInTokens;
		fetched.mockResolvedValue(new Response(JSON.stringify(hmrcAnswer)));
		vi.stubGlobal('fetch', fetched);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		kept.mockReset();
		delete environment.HMRC_CLIENT_ID;
	});

	it("asks HMRC's sandbox for the year to today under the company's nine-digit number, with the fraud prevention headers", async () => {
		await readVatObligationsFromHmrc(supabase, organisationId, madeUpFacts, '2026-12-17');
		const { calls } = fetched.mock;
		const [address, { headers }] = calls[0];
		expect(address).toBe('https://test-api.service.hmrc.gov.uk/organisations/vat/123456789/obligations?from=2025-12-17&to=2026-12-17');
		expect(headers).toMatchObject({ Authorization: 'Bearer made-up-access', 'Gov-Client-Connection-Method': 'WEB_APP_VIA_SERVER' });
	});

	it('keeps the obligations latest first', async () => {
		const obligations = await readVatObligationsFromHmrc(supabase, organisationId, madeUpFacts, '2026-12-17');
		expect(obligations.map((obligation) => obligation.periodKey)).toEqual(['26A2', '26A1']);
		expect(kept).toHaveBeenCalledWith(supabase, organisationId, obligations);
	});

	it.each([
		['YBT is not registered with HMRC', () => delete environment.HMRC_CLIENT_ID, 'not registered with HMRC'],
		['the company is not signed in', () => (tokens = null), 'not signed in to HMRC']
	])('is refused when %s, and HMRC is not called', async (_case, arrange, named) => {
		arrange();
		await expect(readVatObligationsFromHmrc(supabase, organisationId, madeUpFacts, '2026-12-17')).rejects.toThrow(named);
		expect(fetched).not.toHaveBeenCalled();
	});

	it("passes on HMRC's refusal in its own words, keeping nothing", async () => {
		const refusal = { code: 'INVALID_DATE_RANGE', message: 'The date range is invalid' };
		fetched.mockResolvedValue(new Response(JSON.stringify(refusal), { status: 400 }));
		await expect(readVatObligationsFromHmrc(supabase, organisationId, madeUpFacts, '2026-12-17')).rejects.toThrow('INVALID_DATE_RANGE');
		expect(kept).not.toHaveBeenCalled();
	});
});
