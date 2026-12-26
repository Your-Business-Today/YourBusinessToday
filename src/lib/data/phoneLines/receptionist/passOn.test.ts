import { describe, expect, it } from 'vitest';
import { passOnWords, personRungOn, type PassOnOutcome } from './passOn';
import { passOnRefusals, validatePassOn } from './passOnRules';

const asked = { callId: 'conv_01', phoneCallId: 'CA01', person: ' Dan Hughes ' };
const passOnEnding = (outcome: PassOnOutcome | null) => ({ personName: 'Dan Hughes', outcome, answeredSeconds: outcome === 'answered' ? 94 : null });

describe('a call the receptionist passes on', () => {
	it('names its own call, the phone network\'s and the person', () => {
		expect(validatePassOn(asked)).toEqual({ callId: 'conv_01', callSid: 'CA01', personName: 'Dan Hughes' });
	});

	it.each([
		['no call id', { callId: '' }, passOnRefusals.callNotKnown],
		['a phone call id that would change the address it is sent to', { phoneCallId: 'CA01/../CA02' }, passOnRefusals.callNotKnown],
		['a person who is not text', { person: 7 }, passOnRefusals.personMissing],
		['a name longer than its column', { person: 'n'.repeat(121) }, passOnRefusals.personMissing]
	])('is refused with %s', (_, change, refusal) => {
		expect(validatePassOn({ ...asked, ...change })).toBe(refusal);
	});

	it.each([
		['answered', 'Put through to Dan Hughes, who took the call for 94 seconds', 'Dan Hughes'],
		['missed', 'Dan Hughes was rung and did not take the call', 'Dan Hughes'],
		['caller_hung_up', 'The caller rang off while Dan Hughes was rung', 'Dan Hughes'],
		['not_rung', 'Dan Hughes could not be rung', null],
		[null, 'Put through to Dan Hughes', 'Dan Hughes']
	] as const)('that ended %s is said in words', (outcome, words, personRung) => {
		expect(passOnWords(passOnEnding(outcome))).toBe(words);
		expect(personRungOn(passOnEnding(outcome))).toBe(personRung);
	});
});
