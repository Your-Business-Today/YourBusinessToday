import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const environment: Record<string, string> = {};
const contractor = { employerReference: '123/R229', accountsOfficeReference: '123PP87654321', uniqueTaxpayerReference: '2325648152' };
const registration = { uniqueTaxpayerReference: '1234567890', verificationNumber: '', deductionStatus: 'net', verifiedOn: '2026-04-20' };
const line = { supplierId: 's1', name: 'Foundations', registration, gross: 2000, materials: 500, labour: 1500, deduction: 300, paidNet: 1700 };
let cisReturn: Record<string, unknown>;
const kept = vi.fn();
const sentMonths = new Map<string, unknown>();

vi.mock('$env/dynamic/private', () => ({ env: environment }));
vi.mock('$lib/data/ukClock', async (original) => ({ ...(await original<object>()), ukToday: () => '2026-12-17' }));
vi.mock('../cisReturns', () => ({ readCisReturn: async () => cisReturn }));
vi.mock('./cisReturnSubmissions', () => ({ findCisReturnSubmissions: async () => sentMonths, keepCisReturnSent: kept }));

const { sendCisReturnToHmrc } = await import('./sendCisReturnToHmrc');

const supabase = {} as SupabaseClient;
const declarations = { isEmploymentStatusConsidered: true, isEveryoneVerified: true, isInformationCorrect: true, isInactiveForSixMonths: false };
const sending = { organisationId: 'd5c6c8be-4751-405a-a25d-145b8dda9539', taxMonth: '2026-11', accountId: 'a1', declarations };
const acknowledgement =
	'<GovTalkMessage xmlns="http://www.govtalk.gov.uk/CM/envelope"><Header><MessageDetails><Qualifier>acknowledgement</Qualifier>' +
	'<CorrelationID>46DCD4CC7E194088B99857931C185829</CorrelationID><ResponseEndPoint PollInterval="10"></ResponseEndPoint></MessageDetails></Header></GovTalkMessage>';

describe("sending a month's CIS300 to HMRC's Transaction Engine", () => {
	const fetched = vi.fn();

	beforeEach(() => {
		Object.assign(environment, { HMRC_TE_VENDOR_ID: '0920', HMRC_TE_TEST_SENDER_ID: 'CISRUSER1028', HMRC_TE_TEST_PASSWORD: 'made-up' });
		cisReturn = { taxMonth: '2026-11', contractor, lines: [line], isNil: false, filed: null };
		sentMonths.clear();
		fetched.mockResolvedValue(new Response(acknowledgement));
		vi.stubGlobal('fetch', fetched);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		vi.clearAllMocks();
		delete environment.HMRC_TE_VENDOR_ID;
	});

	it("posts the GovTalk message with its IRmark to HMRC's test service and keeps it waiting", async () => {
		await sendCisReturnToHmrc(supabase, sending);
		const { calls } = fetched.mock;
		const [address, { body }] = calls[0];
		expect(address).toBe('https://test-transaction-engine.tax.service.gov.uk/submission');
		expect(body).toContain('<Class>IR-CIS-CIS300MR</Class>');
		expect(body).toMatch(/<IRmark Type="generic">[A-Za-z0-9+/]{27}=<\/IRmark>/);
		expect(body).toContain('<GatewayTest>1</GatewayTest>');
		const { lastCall = [] } = kept.mock;
		const [, , sent] = lastCall;
		expect(sent).toMatchObject({ taxMonth: '2026-11', correlationId: '46DCD4CC7E194088B99857931C185829', standing: 'waiting', isTest: true });
	});

	it.each([
		['YBT has no vendor ID', () => delete environment.HMRC_TE_VENDOR_ID, 'not registered'],
		['the month is not over', () => Object.assign(cisReturn, { taxMonth: '2027-01' }), 'not over'],
		['a subcontractor is not verified', () => Object.assign(cisReturn, { lines: [{ ...line, registration: null }] }), 'not been verified'],
		['the return is already sent', () => sentMonths.set('2026-11', { standing: 'waiting' }), 'already been sent'],
		["the contractor's references are not kept", () => Object.assign(cisReturn, { contractor: { ...contractor, uniqueTaxpayerReference: '' } }), 'UTR']
	])('is refused when %s, before HMRC is called', async (_case, arrange, named) => {
		arrange();
		await expect(sendCisReturnToHmrc(supabase, sending)).rejects.toThrow(named);
		expect(fetched).not.toHaveBeenCalled();
	});
});
