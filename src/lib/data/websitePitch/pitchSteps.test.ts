import { describe, expect, it } from 'vitest';
import { describePitchStanding, pitchFilterOf, pitchStepOfEvent, readPitchFilter } from './pitchSteps';
import { readPitchDay, validateSampleUrl, validateSentTo } from './pitchStepRules';
import { nextActionAfter } from './pitchNextActions';

const sent = { step: 'sample_sent' as const, sampleUrl: '', sentTo: 'Dan Wilson', day: '2026-12-02', recordedAt: '2026-12-02T09:00:00Z' };
const firstOfDecember = Date.parse('2026-12-01T12:00:00Z');

describe('where a pitch stands', () => {
	it('reads the step from the kind of client event', () => {
		expect(pitchStepOfEvent('pitch_meeting_booked')).toBe('meeting_booked');
		expect(pitchStepOfEvent('stage_moved')).toBeNull();
	});

	it('files a lead with no step under not started', () => {
		expect(pitchFilterOf(null)).toBe('not_started');
		expect(pitchFilterOf(sent)).toBe('sample_sent');
	});

	it('takes only a known step as the register filter', () => {
		expect(readPitchFilter('sample_built')).toBe('sample_built');
		expect(readPitchFilter('')).toBeNull();
	});

	it('says who the sample went to and when', () => {
		expect(describePitchStanding(sent)).toBe('Sample sent to Dan Wilson on 2 Dec 2026');
		expect(describePitchStanding(null)).toBe('Pitch not started: no sample built yet');
	});
});

describe('the values a pitch step takes', () => {
	it('refuses a sample link that is missing or not a public web address', () => {
		expect(validateSampleUrl('')).toContain('required');
		expect(validateSampleUrl('http://localhost/sample')).toContain('public web address');
		expect(validateSampleUrl('https://wilson-sample.vercel.app')).toBeNull();
	});

	it('refuses an empty or overlong recipient', () => {
		expect(validateSentTo('')).toContain('required');
		expect(validateSentTo('x'.repeat(201))).toContain('at most 200');
	});

	it('takes a real day and refuses anything else', () => {
		expect(readPitchDay('meetingOn', '2026-12-10', true)).toEqual({ day: '2026-12-10' });
		expect(readPitchDay('meetingOn', '', true)).toEqual({ refusal: 'meetingOn is required, written YYYY-MM-DD.' });
		expect(readPitchDay('sentOn', '', false)).toEqual({ day: '' });
		expect(readPitchDay('sentOn', '2026-02-30', false)).toEqual({ refusal: 'sentOn must be a real day written YYYY-MM-DD.' });
	});
});

describe('nextActionAfter', () => {
	it('moves the lead on to sending, then following up, then the meeting on its day', () => {
		expect(nextActionAfter('sample_built', '', firstOfDecember).nextActionDue).toBe('2026-12-03');
		expect(nextActionAfter('sample_sent', '', firstOfDecember).nextAction).toContain('book a meeting');
		expect(nextActionAfter('meeting_booked', '2026-12-10', firstOfDecember).nextActionDue).toBe('2026-12-10');
	});
});
