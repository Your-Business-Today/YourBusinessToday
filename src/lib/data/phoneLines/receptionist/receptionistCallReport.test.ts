import { describe, expect, it } from 'vitest';
import { isFinishedCallReport, parseReceptionistCallReport } from './receptionistCallReport';

const data = { agent_id: 'agent_01', conversation_id: 'conv_01', metadata: { call_duration_secs: 61.4 } };

describe('the report of a call the receptionist took', () => {
	it('is told apart from the other webhooks ElevenLabs sends', () => {
		expect(isFinishedCallReport({ type: 'post_call_transcription', data })).toBe(true);
		expect(isFinishedCallReport({ type: 'post_call_audio', data })).toBe(false);
		expect(isFinishedCallReport(null)).toBe(false);
	});

	it('gives the agent, the call and its length in whole seconds', () => {
		expect(parseReceptionistCallReport({ data })).toEqual({ agentId: 'agent_01', callId: 'conv_01', callSeconds: 61 });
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
