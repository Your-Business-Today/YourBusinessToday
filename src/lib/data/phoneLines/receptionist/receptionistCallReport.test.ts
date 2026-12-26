import { describe, expect, it } from 'vitest';
import { isFinishedCallReport, parseReceptionistCallReport } from './receptionistCallReport';

const data = {
	agent_id: 'agent_01',
	conversation_id: 'conv_01',
	status: 'done',
	transcript: [
		{ role: 'agent', message: 'Hello, how can I help?' },
		{ role: 'user', message: 'When do you open?\nAnd close?' },
		{ role: 'agent', message: null, tool_calls: [{ tool_name: 'search_company_pages' }] },
		{ role: 'agent', message: 'Nine to five.' }
	],
	metadata: { start_time_unix_secs: 1798275600, call_duration_secs: 61.4 },
	analysis: { transcript_summary: 'Asked the opening hours.' },
	conversation_initiation_client_data: { dynamic_variables: { caller_number: '+447700900999' } }
};

describe('the report of a call the receptionist took', () => {
	it('is told apart from the other webhooks ElevenLabs sends', () => {
		expect(isFinishedCallReport({ type: 'post_call_transcription', data })).toBe(true);
		expect(isFinishedCallReport({ type: 'post_call_audio', data })).toBe(false);
		expect(isFinishedCallReport(null)).toBe(false);
	});

	it('gives the call, its length in whole seconds, who rang and a line for each thing said', () => {
		expect(parseReceptionistCallReport({ data })).toEqual({
			agentId: 'agent_01',
			callId: 'conv_01',
			callSeconds: 61,
			startedAt: '2026-12-26T09:00:00.000Z',
			caller: '+447700900999',
			endedReason: 'customer-ended-call',
			summary: 'Asked the opening hours.',
			transcript: 'Receptionist: Hello, how can I help?\nUser: When do you open? And close?\nReceptionist: Nine to five.'
		});
	});

	it.each([
		['the receptionist rang off', { transcript: [{ role: 'agent', message: 'Goodbye.', tool_calls: [{ tool_name: 'end_call' }] }] }, 'assistant-ended-call'],
		['the call failed', { status: 'failed' }, 'receptionist-failed']
	])('says so when %s', (_, change, endedReason) => {
		expect(parseReceptionistCallReport({ data: { ...data, ...change } })).toMatchObject({ endedReason });
	});

	it('leaves the caller out when they withheld their number, and still gives the length for the minutes', () => {
		const bare = { agent_id: 'agent_01', conversation_id: 'conv_01', metadata: { call_duration_secs: 5 } };
		expect(parseReceptionistCallReport({ data: bare })).toMatchObject({ callSeconds: 5, caller: null, startedAt: null, transcript: '' });
	});

	it.each([
		['no agent', { ...data, agent_id: undefined }],
		['a call id longer than its column', { ...data, conversation_id: 'c'.repeat(65) }],
		['no length', { ...data, metadata: {} }],
		['a length below nothing', { ...data, metadata: { call_duration_secs: -1 } }]
	])('is refused with %s', (_, wrong) => {
		expect(parseReceptionistCallReport({ data: wrong })).toBeNull();
	});
});
