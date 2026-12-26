import { describe, expect, it } from 'vitest';
import { callerMessageRefusals, validateCallerMessage } from './callerMessageRules';

const sent = {
	callId: 'conv_01',
	callerNumber: '+447700900999',
	kind: 'request',
	askedFor: 'Dana',
	callerName: 'Tom Reed',
	callerCompany: '',
	message: ' The gate is stuck. ',
	isUrgent: true
};

describe("a caller's message as the receptionist sends it", () => {
	it('is taken with the number they rang from when they gave no other', () => {
		expect(validateCallerMessage(sent)).toEqual({
			callId: 'conv_01',
			kind: 'request',
			askedFor: 'Dana',
			callerName: 'Tom Reed',
			callerCompany: '',
			callbackNumber: '+447700900999',
			message: 'The gate is stuck.',
			isUrgent: true
		});
	});

	it('keeps the number they gave, and none where theirs was withheld', () => {
		expect(validateCallerMessage({ ...sent, callbackNumber: '01632 960 001' })).toMatchObject({ callbackNumber: '01632 960 001' });
		expect(validateCallerMessage({ ...sent, callerNumber: 'anonymous' })).toMatchObject({ callbackNumber: '' });
	});

	it.each([
		['no call', { callId: '' }, callerMessageRefusals.callNotKnown],
		['a kind YBT does not hold', { kind: 'complaint' }, callerMessageRefusals.kindNotKnown],
		['no message', { message: ' ' }, callerMessageRefusals.messageMissing],
		['a message longer than its column', { message: 'm'.repeat(2001) }, callerMessageRefusals.messageTooLong],
		['a name asked for longer than its column', { askedFor: 'n'.repeat(121) }, callerMessageRefusals.askedForTooLong],
		["a caller's name longer than its column", { callerName: 'n'.repeat(121) }, callerMessageRefusals.callerNameTooLong],
		['a company longer than its column', { callerCompany: 'n'.repeat(121) }, callerMessageRefusals.callerCompanyTooLong],
		['words for a number', { callbackNumber: 'the usual one' }, callerMessageRefusals.callbackNotANumber]
	])('is refused, never cut, with %s', (_, change, refusal) => {
		expect(validateCallerMessage({ ...sent, ...change })).toBe(refusal);
	});
});
