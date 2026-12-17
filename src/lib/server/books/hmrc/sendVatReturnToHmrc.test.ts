import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { madeUpFacts } from '$lib/data/books/hmrc/hmrcFacts.fixture';

const environment: Record<string, string> = {};
const vatSetup = { isVatRegistered: true, vatNumber: '123456789', defaultVatRate: 'standard' };
const boxes = { vatDueSales: 120, vatDueAcquisitions: 0, totalVatDue: 120, vatReclaimedCurrPeriod: 20, netVatDue: 100 };
const period = { start: '2026-07-01', end: '2026-09-30' };
const filedReturn = { id: '9a0c2a53-0f0e-4b7a-9d8e-1c1b0b1e2f3a', periodStart: period.start, periodEnd: period.end };
const openObligation = { periodKey: '26A3', periodStart: period.start, periodEnd: period.end, dueOn: '2026-11-07', status: 'open', receivedOn: null };
const receipt = { processingDate: '2026-12-17T09:30:47Z', formBundleNumber: '123456789012', chargeRefNumber: 'XM002610011594', paymentIndicator: 'DD' };
let filedBefore: typeof filedReturn | null = null;
let obligations = [openObligation];
const markedFiled = vi.fn();
const keptSubmission = vi.fn();
const fulfilled = vi.fn();

vi.mock('$env/dynamic/private', () => ({ env: environment }));
vi.mock('$lib/server/organisations/findVatSetup', () => ({ findVatSetup: async () => vatSetup }));
vi.mock('./hmrcConnections', () => ({ freshHmrcTokens: async () => ({ accessToken: 'made-up-access' }) }));
vi.mock('./vatObligations', () => ({ findVatObligations: async () => obligations, markVatObligationFulfilled: fulfilled }));
vi.mock('./vatSubmissions', () => ({ keepVatSubmission: keptSubmission }));
vi.mock('../vatReturn/vatReturnReading', () => ({ readVatReturn: async () => ({ period, boxes, filed: filedBefore }) }));
vi.mock('../vatReturn/markVatReturnFiled', () => ({ markVatReturnFiled: markedFiled }));

const { sendVatReturnToHmrc } = await import('./sendVatReturnToHmrc');

const supabase = {} as SupabaseClient;
const organisationId = 'd5c6c8be-4751-405a-a25d-145b8dda9539';
const declared = { accountId: '6c7a6d9c-e489-4302-a04f-d185b4553cb2', isDeclarationAgreed: true };
const sendOn = (sender = declared) => sendVatReturnToHmrc(supabase, organisationId, period, madeUpFacts, sender, '2026-12-17');

describe('sending a VAT return to HMRC', () => {
	const fetched = vi.fn();

	beforeEach(() => {
		Object.assign(environment, { HMRC_CLIENT_ID: 'made-up-id', HMRC_CLIENT_SECRET: 'made-up-secret' });
		filedBefore = null;
		obligations = [openObligation];
		markedFiled.mockResolvedValue({ period, boxes, filed: filedReturn });
		fetched.mockResolvedValue(new Response(JSON.stringify(receipt), { status: 201 }));
		vi.stubGlobal('fetch', fetched);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		vi.clearAllMocks();
	});

	it('posts the nine boxes under the open period key, then marks the return filed and keeps the receipt', async () => {
		await sendOn();
		const { calls } = fetched.mock;
		const [address, { method, body }] = calls[0];
		expect(address).toBe('https://test-api.service.hmrc.gov.uk/organisations/vat/123456789/returns');
		expect(method).toBe('POST');
		expect(JSON.parse(body)).toMatchObject({ periodKey: '26A3', netVatDue: 100, finalised: true });
		expect(markedFiled).toHaveBeenCalled();
		expect(fulfilled).toHaveBeenCalledWith(supabase, organisationId, '26A3', '2026-12-17');
		const submission = { vatReturnId: filedReturn.id, periodKey: '26A3', receipt };
		expect(keptSubmission).toHaveBeenCalledWith(supabase, organisationId, submission, declared.accountId);
	});

	it.each([
		['the declaration is not agreed', () => Object.assign(declared, { isDeclarationAgreed: false }), 'declaration'],
		['the period is already filed', () => (filedBefore = filedReturn), 'already filed'],
		['HMRC holds no open obligation for the period', () => (obligations = []), 'no open obligation']
	])('is refused when %s, before HMRC is called', async (_case, arrange, named) => {
		arrange();
		await expect(sendOn()).rejects.toThrow(named);
		Object.assign(declared, { isDeclarationAgreed: true });
		expect(fetched).not.toHaveBeenCalled();
		expect(markedFiled).not.toHaveBeenCalled();
	});

	it("leaves the period open when HMRC refuses the return, in HMRC's own words", async () => {
		const refusal = { code: 'DUPLICATE_SUBMISSION', message: 'The VAT return was already submitted for the given period.' };
		fetched.mockResolvedValue(new Response(JSON.stringify(refusal), { status: 403 }));
		await expect(sendOn()).rejects.toThrow('DUPLICATE_SUBMISSION');
		expect(markedFiled).not.toHaveBeenCalled();
	});
});
