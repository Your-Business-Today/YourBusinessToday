import { describe, expect, it } from 'vitest';
import { answeredSecondsOf, validateArrivingCall, validateTeamMemberLeg } from './arrivingCallRules';

const madeUpCall = { CallSid: 'CA0123456789abcdef', From: '+447700900999', To: '+447700900141' };

describe('a call as the network describes it', () => {
	it('is taken with its caller and the line it was made to', () => {
		expect(validateArrivingCall(madeUpCall)).toEqual({ callSid: 'CA0123456789abcdef', caller: '+447700900999', lineNumber: '+447700900141' });
	});

	it('names a withheld caller as unknown', () => {
		expect(validateArrivingCall({ ...madeUpCall, From: '' })).toMatchObject({ caller: 'unknown' });
	});

	it.each([
		['no call id', { CallSid: '' }],
		['a call id with odd characters', { CallSid: 'CA<script>' }],
		['a line number not in international form', { To: '07700900141' }]
	])('is refused with %s', (_, change) => {
		expect(validateArrivingCall({ ...madeUpCall, ...change })).toBeNull();
	});

	it("takes a team member's leg only with the call it belongs to and a line code", () => {
		const leg = { ParentCallSid: 'CA0123456789abcdef', To: '+447700900150' };
		expect(validateTeamMemberLeg(leg, '2041')).toEqual({ parentCallSid: 'CA0123456789abcdef', teamNumber: '+447700900150', lineCode: '2041' });
		expect(validateTeamMemberLeg(leg, '20 41')).toBeNull();
		expect(validateTeamMemberLeg({ ...leg, ParentCallSid: '' }, '2041')).toBeNull();
	});

	it('reads how long an answered leg lasted only from whole seconds', () => {
		expect(answeredSecondsOf({ DialCallDuration: '84' })).toBe(84);
		expect(answeredSecondsOf({})).toBeNull();
	});
});
