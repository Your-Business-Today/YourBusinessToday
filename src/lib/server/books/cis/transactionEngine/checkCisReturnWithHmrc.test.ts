import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const waiting = { id: 'sub-1', taxMonth: '2026-11', correlationId: 'C0FFEE', pollAddress: 'https://test-transaction-engine.tax.service.gov.uk/poll', standing: 'waiting' };
const sentMonths = new Map<string, unknown>();
const answered = vi.fn();
const markedFiled = vi.fn();

vi.mock('../cisReturns', () => ({ markCisReturnFiled: markedFiled }));
vi.mock('./cisReturnSubmissions', () => ({ findCisReturnSubmissions: async () => sentMonths, keepCisReturnAnswer: answered }));

const { checkCisReturnWithHmrc } = await import('./checkCisReturnWithHmrc');

const supabase = {} as SupabaseClient;
const check = { organisationId: 'd5c6c8be-4751-405a-a25d-145b8dda9539', taxMonth: '2026-11', accountId: 'a1' };
const answerOf = (qualifier: string, inside = '') =>
	`<GovTalkMessage xmlns="http://www.govtalk.gov.uk/CM/envelope"><Header><MessageDetails><Qualifier>${qualifier}</Qualifier>` +
	`<CorrelationID>C0FFEE</CorrelationID><ResponseEndPoint PollInterval="10"></ResponseEndPoint></MessageDetails></Header>${inside}</GovTalkMessage>`;
const accepted = answerOf('response', '<Body><SuccessResponse><Message>Thank you for your submission</Message></SuccessResponse></Body>');
const refused = answerOf('error', '<GovTalkDetails><GovTalkErrors><Error><Number>3001</Number><Text>The submission of this document has failed</Text></Error></GovTalkErrors></GovTalkDetails>');

describe("asking HMRC for its answer to a month's CIS300", () => {
	const fetched = vi.fn();

	beforeEach(() => {
		sentMonths.set('2026-11', waiting);
		vi.stubGlobal('fetch', fetched);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		vi.clearAllMocks();
	});

	it('marks the return filed once HMRC accepts it, keeps its words and deletes the Transaction Engine copy', async () => {
		fetched.mockResolvedValueOnce(new Response(accepted)).mockResolvedValueOnce(new Response(answerOf('response')));
		await checkCisReturnWithHmrc(supabase, check);
		expect(answered).toHaveBeenCalledWith(supabase, 'sub-1', { standing: 'accepted', hmrcAnswer: 'Thank you for your submission' });
		expect(markedFiled).toHaveBeenCalledWith(supabase, check);
		const { calls } = fetched.mock;
		const [deleteAddress, { body }] = calls[1];
		expect(deleteAddress).toBe('https://test-transaction-engine.tax.service.gov.uk/submission');
		expect(body).toContain('<Function>delete</Function>');
	});

	it("keeps a refusal in HMRC's words and leaves the month open", async () => {
		fetched.mockResolvedValue(new Response(refused));
		await checkCisReturnWithHmrc(supabase, check);
		expect(answered).toHaveBeenCalledWith(supabase, 'sub-1', { standing: 'refused', hmrcAnswer: '3001: The submission of this document has failed' });
		expect(markedFiled).not.toHaveBeenCalled();
	});

	it('changes nothing while HMRC has not answered', async () => {
		fetched.mockResolvedValue(new Response(answerOf('acknowledgement')));
		await checkCisReturnWithHmrc(supabase, check);
		expect(answered).not.toHaveBeenCalled();
	});

	it('is refused when nothing is waiting for the month', async () => {
		sentMonths.clear();
		await expect(checkCisReturnWithHmrc(supabase, check)).rejects.toThrow('waiting');
		expect(fetched).not.toHaveBeenCalled();
	});
});
