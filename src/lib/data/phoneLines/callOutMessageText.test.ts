import { describe, expect, it } from 'vitest';
import type { CallReport } from './callReport';
import { callOutMessageText } from './callOutMessageText';

const report: CallReport = {
	callId: 'call',
	lineNumber: '+447700900141',
	lineLabel: 'Harbour Lane Emergency 2041',
	agentName: 'Ellie',
	caller: '+447700900999',
	startedAt: '2026-12-20T03:10:00Z',
	durationSeconds: 95,
	summary: 'Sam rang about water coming through the ceiling of Flat 4. Please call back.',
	endedReason: 'assistant-ended-call',
	recordingLink: '',
	details: { caller_name: 'Sam Field', urgent: 'yes', site_or_property: 'Flat 4, 12 Harbour Lane' },
	transcript: 'What was said.'
};

const lineName = 'Harbour Lane Emergency 2041';

describe('the text the call-out team gets with each message Ellie takes', () => {
	it('leads with urgent, then who rang, their number, the place and the message', () => {
		expect(callOutMessageText(lineName, report)).toBe(
			'Harbour Lane Emergency 2041: URGENT message Ellie took from Sam Field on 07700 900999. At Flat 4, 12 Harbour Lane. ' +
				'Sam rang about water coming through the ceiling of Flat 4. Please call back.'
		);
	});

	it('gives the callback number the caller asked for rather than the one they rang from', () => {
		const withCallback = { ...report, details: { ...report.details, callback_number: '020 7946 0000' } };
		expect(callOutMessageText(lineName, withCallback)).toContain('from Sam Field on 020 7946 0000.');
	});

	it('leaves out urgent, a name and a place the agent did not give', () => {
		const plain = { ...report, caller: 'withheld', details: { urgent: 'no' } };
		expect(callOutMessageText(lineName, plain)).toBe(
			'Harbour Lane Emergency 2041: message Ellie took from a caller from a withheld number. ' +
				'Sam rang about water coming through the ceiling of Flat 4. Please call back.'
		);
	});

	it('keeps a long message within one text', () => {
		const long = { ...report, summary: 'word '.repeat(400) };
		expect(callOutMessageText(lineName, long).length).toBe(1500);
	});
});
