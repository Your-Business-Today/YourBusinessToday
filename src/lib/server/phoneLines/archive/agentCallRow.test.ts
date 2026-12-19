import { describe, expect, it } from 'vitest';
import { archivedCallLimits } from '$lib/data/phoneLines/archivedCall';
import { agentCallRow } from './agentCallRow';

const lineId = '11111111-1111-4111-8111-111111111111';

const call = {
	id: 'call-1',
	phoneNumberId: 'number-1012',
	createdAt: '2026-12-17T09:00:00.000Z',
	startedAt: '2026-12-17T09:00:02.000Z',
	endedAt: '2026-12-17T09:03:02.000Z',
	endedReason: 'customer-ended-call',
	customer: { number: '+447700900123' },
	analysis: { summary: 'A leak at Flat 4.', structuredData: { urgency: 'urgent' } },
	artifact: { transcript: 'AI: Hello.\nUser: There is a leak.' }
};

describe('agentCallRow', () => {
	it('keeps the time, caller, ending, summary, call details and transcript of a call on a held line', () => {
		expect(agentCallRow(call, lineId)).toEqual({
			phone_line_id: lineId,
			agent_call_id: 'call-1',
			caller: '+447700900123',
			started_at: '2026-12-17T09:00:02.000Z',
			ended_at: '2026-12-17T09:03:02.000Z',
			ended_reason: 'customer-ended-call',
			summary: 'A leak at Flat 4.',
			details: { urgency: 'urgent' },
			transcript: 'AI: Hello.\nUser: There is a leak.'
		});
	});

	it('times a call that never started by when it was made, with no summary or transcript', () => {
		const neverStarted = { id: 'call-2', createdAt: '2026-12-17T10:00:00.000Z', endedReason: 'pipeline-error' };
		expect(agentCallRow(neverStarted, lineId)).toMatchObject({ started_at: '2026-12-17T10:00:00.000Z', summary: '', transcript: '', caller: null });
	});

	it('refuses a call whose transcript does not fit, rather than cutting it', () => {
		const longTranscript = 'a'.repeat(archivedCallLimits.longestTranscript + 1);
		expect(agentCallRow({ ...call, artifact: { transcript: longTranscript } }, lineId)).toBe(
			`call call-1: its transcript is over ${archivedCallLimits.longestTranscript} characters`
		);
	});

	it('refuses a call with no id', () => {
		expect(agentCallRow({ createdAt: call.createdAt }, lineId)).toBe('a call came without its id or time');
	});
});
