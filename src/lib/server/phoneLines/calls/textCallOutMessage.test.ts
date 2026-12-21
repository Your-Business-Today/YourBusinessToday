import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { CallReport } from '$lib/data/phoneLines/callReport';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { ringingLine } from '$lib/data/phoneLines/ringingLine.fixture';

const held = vi.hoisted(() => ({ line: null as PhoneLine | null }));
const texted = vi.hoisted(() => vi.fn(async () => 1));
vi.mock('./findPhoneLineByNumber', () => ({ findPhoneLineByNumber: async () => held.line }));
vi.mock('./textTheTeam', () => ({ textTheTeam: texted }));

const { textCallOutMessage } = await import('./textCallOutMessage');

const service = {} as SupabaseClient;
const report = {
	callId: 'call',
	lineNumber: ringingLine.number,
	caller: '+447700900999',
	summary: 'A leak in Flat 4.',
	details: { urgent: 'yes' }
} as unknown as CallReport;
const callOutLine = { ...ringingLine, ringing: { ...ringingLine.ringing, isCallOutLine: true } };

beforeEach(() => texted.mockClear());

describe("texting a call-out team Ellie's message", () => {
	it('texts the team of a call-out line the message', async () => {
		held.line = callOutLine;
		expect(await textCallOutMessage(service, report)).toBe(1);
		expect(texted).toHaveBeenCalledWith(callOutLine, expect.stringContaining('URGENT message Ellie took'));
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
