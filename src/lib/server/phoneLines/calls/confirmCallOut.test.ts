import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { CallReport } from '$lib/data/phoneLines/callReport';
import type { ClientConfirmationChannel } from '$lib/data/phoneLines/clientConfirmation';
import { ringingLine } from '$lib/data/phoneLines/ringingLine.fixture';

const held = vi.hoisted(() => ({ channel: 'text' as ClientConfirmationChannel, isFirstReport: true, isSent: true }));
const sent = vi.hoisted(() => vi.fn(async () => held.isSent));
const markedSent = vi.hoisted(() => vi.fn(async () => undefined));
vi.mock('./findPhoneLineByNumber', () => ({ findPhoneLineByNumber: async () => ringingLine }));
vi.mock('../callOuts/sendCallerText', () => ({ sendCallerText: sent, CallerTextKinds: { taken: 'taken' } }));
vi.mock('./clientConfirmations', () => ({
	readClientConfirmationChannel: async () => held.channel,
	holdClientConfirmation: async () => held.isFirstReport,
	markClientConfirmationSent: markedSent
}));

const { confirmCallOut } = await import('./confirmCallOut');

const service = {} as SupabaseClient;
const urgentReport = {
	callId: 'call-1',
	lineNumber: ringingLine.number,
	caller: '+447700900999',
	transcript: 'User: Water is pouring through the ceiling.',
	details: { urgent: 'yes', call_type: 'existing job or site' }
} as unknown as CallReport;

beforeEach(() => {
	Object.assign(held, { channel: 'text', isFirstReport: true, isSent: true });
	sent.mockClear();
	markedSent.mockClear();
});

describe("confirming a call-out to its caller", () => {
	it('texts the caller from the line, naming the company, and records it sent', async () => {
		expect(await confirmCallOut(service, urgentReport)).toBe(true);
		expect(sent).toHaveBeenCalledWith(
			service,
			expect.objectContaining({ lineNumber: ringingLine.number, kind: 'taken', to: '+447700900999', body: expect.stringContaining(`${ringingLine.companyName}:`) })
		);
		expect(markedSent).toHaveBeenCalledWith(service, 'call-1');
	});

	it('sends nothing on a line whose confirmation is off', async () => {
		held.channel = 'off';
		expect(await confirmCallOut(service, urgentReport)).toBe(false);
		expect(sent).not.toHaveBeenCalled();
	});

	it('texts once when the same report comes twice', async () => {
		held.isFirstReport = false;
		expect(await confirmCallOut(service, urgentReport)).toBe(false);
		expect(sent).not.toHaveBeenCalled();
	});

	it('sends nothing for a call that is not a call-out', async () => {
		const enquiry = { ...urgentReport, details: { urgent: 'no', call_type: 'new enquiry' } } as CallReport;
		expect(await confirmCallOut(service, enquiry)).toBe(false);
		expect(sent).not.toHaveBeenCalled();
	});

	it('does not record a text that did not go as sent', async () => {
		held.isSent = false;
		expect(await confirmCallOut(service, urgentReport)).toBe(false);
		expect(markedSent).not.toHaveBeenCalled();
	});
});
