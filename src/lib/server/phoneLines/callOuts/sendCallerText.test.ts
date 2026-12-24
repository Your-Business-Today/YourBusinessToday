import { beforeEach, describe, expect, it, vi } from 'vitest';
import { callOutTablesAnswering } from './callOutTable.fixture';
import type { CallerText } from './sendCallerText';

const held = vi.hoisted(() => ({ channel: 'text' }));
const sent = vi.hoisted(() => vi.fn(async () => 1));
vi.mock('../calls/clientConfirmations', () => ({ readClientConfirmationChannel: async () => held.channel }));
vi.mock('../calls/twilioTexts', () => ({ sendTexts: sent }));
const { sendCallerText } = await import('./sendCallerText');

const text: CallerText = { phoneLineId: 'line', lineNumber: '+447700900141', agentCallId: 'call-1', kind: 'accepted', to: '+447700900999', body: 'John has accepted.' };

function spent(textParts: number) {
	return callOutTablesAnswering({ phone_line_caller_texts: [{ text_parts: textParts }] });
}

beforeEach(() => {
	held.channel = 'text';
	sent.mockClear();
	vi.spyOn(console, 'error').mockImplementation(() => undefined);
});

describe('a text to a caller', () => {
	it("goes from the line's number, its spending recorded", async () => {
		const { service, asked } = spent(20);
		expect(await sendCallerText(service, text)).toBe(true);
		expect(sent).toHaveBeenCalledWith('+447700900141', [{ to: '+447700900999', body: 'John has accepted.' }]);
		expect(asked[1].steps).toEqual([['insert', [{ phone_line_id: 'line', agent_call_id: 'call-1', kind: 'accepted', text_parts: 1 }]]]);
	});

	it('does not go while the line is switched off', async () => {
		held.channel = 'off';
		const { service, asked } = spent(0);
		expect(await sendCallerText(service, text)).toBe(false);
		expect(asked).toEqual([]);
		expect(sent).not.toHaveBeenCalled();
	});

	it("does not go once the month's £10 is spent", async () => {
		const { service, asked } = spent(188);
		expect(await sendCallerText(service, text)).toBe(false);
		expect(asked).toHaveLength(1);
		expect(sent).not.toHaveBeenCalled();
	});
});
