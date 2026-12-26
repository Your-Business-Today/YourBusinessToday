import { describe, expect, it } from 'vitest';
import { afterCallText } from './afterCallText';
import { CallOutcomes } from './phoneLineCall';

const call = { lineName: 'Jewel PFP 1013', caller: '+447700900999', answeredBy: null, answeredSeconds: null, isTakenByEllie: true };

describe('the text the team gets after each call', () => {
	it('says who took an answered call and for how long', () => {
		const answered = { ...call, outcome: CallOutcomes.answered, answeredBy: 'Stuart', answeredSeconds: 184 };
		expect(afterCallText(answered)).toBe('Jewel PFP 1013: call from +447700900999. Stuart took it, 3 min.');
	});

	it('says a short answered call lasted under a minute', () => {
		const answered = { ...call, outcome: CallOutcomes.answered, answeredBy: 'Stuart', answeredSeconds: 40 };
		expect(afterCallText(answered)).toBe('Jewel PFP 1013: call from +447700900999. Stuart took it, under a minute.');
	});

	it('says Ellie took a call nobody picked up', () => {
		expect(afterCallText({ ...call, outcome: CallOutcomes.missed })).toBe(
			'Jewel PFP 1013: call from +447700900999. Nobody picked up, so Ellie took it and will send the message.'
		);
	});

	it('asks for a call back when the line has no Ellie to take a message', () => {
		const missed = { ...call, outcome: CallOutcomes.missed, isTakenByEllie: false };
		expect(afterCallText(missed)).toBe('Jewel PFP 1013: call from +447700900999. Nobody picked up, so please ring them back.');
	});

	it('says the caller rang off before anyone picked up', () => {
		expect(afterCallText({ ...call, outcome: CallOutcomes.callerHungUp })).toBe(
			'Jewel PFP 1013: call from +447700900999. They rang off before anyone picked up.'
		);
	});

	it('names a withheld number as such', () => {
		expect(afterCallText({ ...call, caller: 'unknown', outcome: CallOutcomes.missed })).toContain('call from a withheld number.');
	});
});
