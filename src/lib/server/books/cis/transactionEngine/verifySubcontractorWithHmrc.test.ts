import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const environment: Record<string, string> = {};
const fullContractor = { employerReference: '123/R229', accountsOfficeReference: '123PP87654321', uniqueTaxpayerReference: '2325648152' };
let contractor: Record<string, string>;
let latest: unknown;
const kept = vi.fn();

vi.mock('$env/dynamic/private', () => ({ env: environment }));
vi.mock('$lib/data/ukClock', async (original) => ({ ...(await original<object>()), ukToday: () => '2026-12-17' }));
vi.mock('$lib/server/books/suppliers/suppliers', () => ({ findSupplier: async () => ({ id: 's1', name: 'Harbour Brickwork' }) }));
vi.mock('../cisContractors', () => ({ findCisContractor: async () => contractor }));
vi.mock('./cisVerifications', () => ({ findLatestCisVerification: async () => latest, keepCisVerificationSent: kept }));

const { verifySubcontractorWithHmrc } = await import('./verifySubcontractorWithHmrc');

const supabase = {} as SupabaseClient;
const fields = { subcontractorKind: 'soletrader', uniqueTaxpayerReference: '1234567890', nationalInsuranceNumber: 'AB123456C' };
const request = { organisationId: 'd5c6c8be-4751-405a-a25d-145b8dda9539', supplierId: 's1', accountId: 'a1', fields };
const acknowledgement =
	'<GovTalkMessage xmlns="http://www.govtalk.gov.uk/CM/envelope"><Header><MessageDetails><Qualifier>acknowledgement</Qualifier>' +
	'<CorrelationID>7A1B</CorrelationID><ResponseEndPoint PollInterval="10"></ResponseEndPoint></MessageDetails></Header></GovTalkMessage>';

describe("sending a subcontractor to HMRC's Transaction Engine to verify", () => {
	const fetched = vi.fn();

	beforeEach(() => {
		Object.assign(environment, { HMRC_TE_VENDOR_ID: '0920', HMRC_TE_TEST_SENDER_ID: 'CISRUSER1028', HMRC_TE_TEST_PASSWORD: 'made-up' });
		contractor = { ...fullContractor };
		latest = null;
		fetched.mockResolvedValue(new Response(acknowledgement));
		vi.stubGlobal('fetch', fetched);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		vi.clearAllMocks();
		delete environment.HMRC_TE_VENDOR_ID;
	});

	it("posts the verification with its IRmark under the supplier's name and keeps it waiting, without the National Insurance number", async () => {
		await verifySubcontractorWithHmrc(supabase, request);
		const { calls } = fetched.mock;
		const [address, { body }] = calls[0];
		expect(address).toBe('https://test-transaction-engine.tax.service.gov.uk/submission');
		expect(body).toContain('<Class>IR-CIS-VERIFY</Class>');
		expect(body).toContain('<Action>verify</Action><Type>soletrader</Type><TradingName>Harbour Brickwork</TradingName><UTR>1234567890</UTR><NINO>AB123456C</NINO>');
		expect(body).toContain('<PeriodEnd>2027-01-05</PeriodEnd>');
		expect(body).toMatch(/<IRmark Type="generic">[A-Za-z0-9+/]{27}=<\/IRmark>/);
		const { lastCall = [] } = kept.mock;
		const [, , sent] = lastCall;
		expect(sent).toMatchObject({ supplierId: 's1', subcontractorKind: 'soletrader', uniqueTaxpayerReference: '1234567890', correlationId: '7A1B', standing: 'waiting' });
		expect(JSON.stringify(sent)).not.toContain('AB123456C');
	});

	it.each([
		['YBT has no vendor ID', () => delete environment.HMRC_TE_VENDOR_ID, 'not registered'],
		["the contractor's references are not kept", () => Object.assign(contractor, { accountsOfficeReference: '' }), 'Accounts Office'],
		['the subcontractor is already waiting', () => (latest = { standing: 'waiting' }), 'already waiting'],
		['the UTR is misshapen', () => Object.assign(fields, { uniqueTaxpayerReference: '123' }), 'uniqueTaxpayerReference']
	])('is refused when %s, before HMRC is called', async (_case, arrange, named) => {
		arrange();
		await expect(verifySubcontractorWithHmrc(supabase, request)).rejects.toThrow(named);
		expect(fetched).not.toHaveBeenCalled();
		Object.assign(fields, { uniqueTaxpayerReference: '1234567890' });
	});
});
