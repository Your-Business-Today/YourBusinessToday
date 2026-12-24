import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { CallReport } from '$lib/data/phoneLines/callReport';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { ringingLine } from '$lib/data/phoneLines/ringingLine.fixture';

const held = vi.hoisted(() => ({ line: null as PhoneLine | null, channel: 'off' }));
const texted = vi.hoisted(() => vi.fn(async () => 1));
const sent = vi.hoisted(() => vi.fn(async (_from: string, texts: unknown[]) => texts.length));
const opened = vi.hoisted(() => vi.fn());
vi.mock('./findPhoneLineByNumber', () => ({ findPhoneLineByNumber: async () => held.line }));
vi.mock('./textTheTeam', () => ({ textTheTeam: texted }));
vi.mock('./twilioTexts', () => ({ sendTexts: sent }));
vi.mock('./clientConfirmations', () => ({ readClientConfirmationChannel: async () => held.channel }));
vi.mock('../callOuts/openCallOut', () => ({ openCallOut: opened, callOutLink: ({ token }: { token: string }) => `https://ybt.example/call-outs/${token}` }));

const { textCallOutMessage } = await import('./textCallOutMessage');

const service = {} as SupabaseClient;
const report = {
	callId: 'call',
	lineNumber: ringingLine.number,
	caller: '+447700900999',
	summary: 'A leak in Flat 4.',
	transcript: 'User: There is a leak.',
	details: { urgent: 'yes' }
} as unknown as CallReport;
const callOutLine = { ...ringingLine, ringing: { ...ringingLine.ringing, isCallOutLine: true } };

const engineers = [
	{ token: 'john', name: 'John Reed', number: '+447700900161' },
	{ token: 'sam', name: 'Sam Cole', number: '+447700900162' }
];

beforeEach(() => {
	held.channel = 'off';
	texted.mockClear();
	sent.mockClear();
	opened.mockReset().mockResolvedValue(engineers);
});

describe("texting a call-out team Ellie's message", () => {
	it('texts the team of a call-out line the message', async () => {
		held.line = callOutLine;
		expect(await textCallOutMessage(service, report)).toBe(1);
		expect(texted).toHaveBeenCalledWith(callOutLine, expect.stringContaining('URGENT message Ellie took'));
	});

	it('opens no call-out and gives no link while the line texts no caller', async () => {
		held.line = callOutLine;
		await textCallOutMessage(service, report);
		expect(opened).not.toHaveBeenCalled();
	});

	it('gives each engineer a link of their own once the line texts its callers', async () => {
		Object.assign(held, { line: callOutLine, channel: 'text' });
		expect(await textCallOutMessage(service, report)).toBe(2);
		expect(sent).toHaveBeenCalledWith(ringingLine.number, [
			{ to: '+447700900161', body: expect.stringContaining('https://ybt.example/call-outs/john') },
			{ to: '+447700900162', body: expect.stringContaining('https://ybt.example/call-outs/sam') }
		]);
		expect(texted).not.toHaveBeenCalled();
	});

	it('still texts the message when no link can be made', async () => {
		Object.assign(held, { line: callOutLine, channel: 'text' });
		opened.mockRejectedValue(new Error('no table'));
		vi.spyOn(console, 'error').mockImplementationOnce(() => undefined);
		expect(await textCallOutMessage(service, report)).toBe(1);
		expect(texted).toHaveBeenCalledWith(callOutLine, expect.stringContaining('A leak in Flat 4.'));
	});

	it('gives no link for a sales call', async () => {
		Object.assign(held, { line: callOutLine, channel: 'text' });
		await textCallOutMessage(service, { ...report, details: { call_type: 'sales call' } });
		expect(opened).not.toHaveBeenCalled();
	});

	it('texts nobody on a line that is not a call-out line', async () => {
		held.line = ringingLine;
		expect(await textCallOutMessage(service, report)).toBe(0);
		expect(texted).not.toHaveBeenCalled();
	});

	it('texts nobody for a number no line holds', async () => {
		held.line = null;
		expect(await textCallOutMessage(service, report)).toBe(0);
		expect(texted).not.toHaveBeenCalled();
	});
});
