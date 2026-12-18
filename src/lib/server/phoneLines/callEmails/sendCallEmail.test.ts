import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { endOfCallMessage, parseCallReport } from '$lib/data/phoneLines/callReport';
import { endOfCallReportFor, jewelLines } from '$lib/data/phoneLines/jewelLines.fixture';

const delivery = vi.hoisted(() => ({ send: vi.fn() }));
const lineFound = vi.hoisted(() => ({ current: null as unknown }));
vi.mock('$lib/server/email/sendTransactionalEmail', () => ({ sendTransactionalEmail: delivery.send }));
vi.mock('../calls/findPhoneLineByNumber', () => ({ findPhoneLineByNumber: async () => lineFound.current }));

const { callEmailSender, sendCallEmail } = await import('./sendCallEmail');

const propertyServeLine = jewelLines[1];
const service = {} as SupabaseClient;

function reportFor(details: Record<string, unknown>) {
	return parseCallReport(endOfCallMessage(endOfCallReportFor(propertyServeLine, details)) ?? {});
}

beforeEach(() => {
	vi.clearAllMocks();
	vi.spyOn(console, 'log').mockImplementation(() => undefined);
	vi.spyOn(console, 'error').mockImplementation(() => undefined);
	lineFound.current = propertyServeLine;
	delivery.send.mockResolvedValue('sent');
});

describe('sending a call’s email', () => {
	it('goes from Ellie in the company’s name, replies going to the mailbox it was sent to', async () => {
		const result = await sendCallEmail(service, reportFor({ message_for: 'quotes' }));
		expect(result).toEqual({ delivery: 'sent', sentTo: 'enquiries@jewelps.co.uk' });
		expect(delivery.send).toHaveBeenCalledWith(
			expect.objectContaining({
				from: '"Ellie - Jewel Property Serve calls" <calls@yourbusiness.today>',
				to: 'enquiries@jewelps.co.uk',
				cc: 'info@jewelps.co.uk',
				replyTo: 'enquiries@jewelps.co.uk'
			})
		);
	});

	it('falls back to the line’s mailbox when a team mailbox refuses it, saying where it could not go', async () => {
		delivery.send.mockResolvedValueOnce('failed');
		const result = await sendCallEmail(service, reportFor({ message_for: 'accounts' }));
		expect(result).toEqual({ delivery: 'sent', sentTo: 'info@jewelps.co.uk' });
		const fallbackSubject = '[Could not deliver to accounts@jewelps.co.uk] Jewel Property Serve call message for accounts';
		const fallback = expect.objectContaining({ to: 'info@jewelps.co.uk', subject: fallbackSubject });
		expect(delivery.send).toHaveBeenNthCalledWith(2, fallback);
	});

	it('logs a failed send without the caller’s number or what was said', async () => {
		delivery.send.mockResolvedValue('failed');
		const result = await sendCallEmail(service, reportFor({}));
		expect(result).toEqual({ delivery: 'failed', sentTo: null });
		const outcome = { callId: 'call-1012', line: '1012', delivery: 'failed', sentTo: null };
		expect(console.error).toHaveBeenCalledWith('Call email NOT sent', outcome);
		expect(console.error).toHaveBeenCalledTimes(1);
	});

	it('sends nothing for a number no line holds', async () => {
		lineFound.current = null;
		expect(await sendCallEmail(service, reportFor({}))).toEqual({ delivery: 'no_line', sentTo: null });
		expect(delivery.send).not.toHaveBeenCalled();
	});

	it('keeps a company name from breaking the sender’s address', () => {
		expect(callEmailSender({ ...propertyServeLine, companyName: 'Smith <"Sons">' })).toBe('"Ellie - Smith Sons calls" <calls@yourbusiness.today>');
	});
});
