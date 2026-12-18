import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const waiting = { id: 'ver-1', supplierId: 's1', uniqueTaxpayerReference: '1234567890', correlationId: '7A1B', pollAddress: null, standing: 'waiting' };
let latest: unknown;
const answered = vi.fn();
const registered = vi.fn();

vi.mock('$lib/data/ukClock', async (original) => ({ ...(await original<object>()), ukToday: () => '2026-12-17' }));
vi.mock('$lib/server/books/suppliers/suppliers', () => ({ findSupplier: async () => ({ id: 's1', name: 'Harbour Brickwork' }) }));
vi.mock('../cisRegistrations', () => ({ keepCisRegistration: registered }));
vi.mock('./cisVerifications', () => ({ findLatestCisVerification: async () => latest, keepCisVerificationAnswer: answered }));

const { checkSubcontractorVerificationWithHmrc } = await import('./checkSubcontractorVerificationWithHmrc');

const supabase = {} as SupabaseClient;
const organisationId = 'd5c6c8be-4751-405a-a25d-145b8dda9539';
const check = { organisationId, supplierId: 's1' };
const answerOf = (qualifier: string, inside = '') =>
	`<GovTalkMessage xmlns="http://www.govtalk.gov.uk/CM/envelope"><Header><MessageDetails><Qualifier>${qualifier}</Qualifier>` +
	`<CorrelationID>7A1B</CorrelationID></MessageDetails></Header>${inside}</GovTalkMessage>`;
const matchedNet =
	'<Body><IRenvelope><CISresponse><Contractor><UTR>2325648152</UTR></Contractor><Subcontractor><TradingName>Harbour Brickwork</TradingName>' +
	'<UTR>1234567890</UTR><Matched>matched</Matched><TaxTreatment>net</TaxTreatment><VerificationNumber>V1234567890</VerificationNumber></Subcontractor></CISresponse></IRenvelope></Body>';
const refused = '<GovTalkDetails><GovTalkErrors><Error><Number>3001</Number><Text>The submission of this document has failed</Text></Error></GovTalkErrors></GovTalkDetails>';

describe("asking HMRC for its answer to a subcontractor's verification", () => {
	const fetched = vi.fn();

	beforeEach(() => {
		latest = waiting;
		vi.stubGlobal('fetch', fetched);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		vi.clearAllMocks();
	});

	it('keeps the status HMRC gave on the register, verified today, and deletes the Transaction Engine copy', async () => {
		fetched.mockResolvedValueOnce(new Response(answerOf('response', matchedNet))).mockResolvedValueOnce(new Response(answerOf('response')));
		await checkSubcontractorVerificationWithHmrc(supabase, check);
		const registration = { uniqueTaxpayerReference: '1234567890', verificationNumber: 'V1234567890', deductionStatus: 'net', verifiedOn: '2026-12-17' };
		expect(registered).toHaveBeenCalledWith(supabase, organisationId, 's1', registration);
		expect(answered).toHaveBeenCalledWith(supabase, 'ver-1', expect.objectContaining({ standing: 'accepted' }));
		const { calls } = fetched.mock;
		const [, { body }] = calls[1];
		expect(body).toContain('<Function>delete</Function>');
	});

	it("keeps a refusal in HMRC's words and changes nothing on the register", async () => {
		fetched.mockResolvedValue(new Response(answerOf('error', refused)));
		await checkSubcontractorVerificationWithHmrc(supabase, check);
		expect(answered).toHaveBeenCalledWith(supabase, 'ver-1', { standing: 'refused', hmrcAnswer: '3001: The submission of this document has failed' });
		expect(registered).not.toHaveBeenCalled();
	});

	it('changes nothing while HMRC has not answered', async () => {
		fetched.mockResolvedValue(new Response(answerOf('acknowledgement')));
		await checkSubcontractorVerificationWithHmrc(supabase, check);
		expect(answered).not.toHaveBeenCalled();
	});

	it('is refused when nothing is waiting for the subcontractor', async () => {
		latest = null;
		await expect(checkSubcontractorVerificationWithHmrc(supabase, check)).rejects.toThrow('not waiting');
		expect(fetched).not.toHaveBeenCalled();
	});
});
