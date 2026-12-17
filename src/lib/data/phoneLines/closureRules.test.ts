import { describe, expect, it } from 'vitest';
import { closureIdOf, validatePhoneLineClosure } from './closureRules';
import { phoneLineRefusals } from './phoneLineRefusals';

const christmas = { lineCode: '1013', firstDay: '2026-12-24', lastDay: '2027-01-02', reason: 'Christmas shutdown' };

describe('closing a line for some days', () => {
	it('takes the days and the reason as given', () => {
		expect(validatePhoneLineClosure(christmas)).toEqual(christmas);
	});

	it('takes a single day closed', () => {
		const boxingDay = { ...christmas, firstDay: '2026-12-26', lastDay: '2026-12-26' };
		expect(validatePhoneLineClosure(boxingDay)).toEqual(boxingDay);
	});

	it.each([
		['a day that is not a date', { ...christmas, firstDay: '24/12/2026' }, phoneLineRefusals.closureDayNotADay],
		['a day the calendar does not hold', { ...christmas, lastDay: '2027-02-30' }, phoneLineRefusals.closureDayNotADay],
		['days out of order', { ...christmas, lastDay: '2026-12-23' }, phoneLineRefusals.closureEndsBeforeItStarts],
		['no reason', { ...christmas, reason: '  ' }, phoneLineRefusals.closureReasonMissing],
		['a reason past its column', { ...christmas, reason: 'x'.repeat(121) }, phoneLineRefusals.closureReasonTooLong],
		['a line code that is not a code', { ...christmas, lineCode: '10 13' }, phoneLineRefusals.lineCodeNotACode]
	])('refuses %s', (_case, given, refusal) => {
		expect(validatePhoneLineClosure(given)).toBe(refusal);
	});

	it('reads a closure id only when it is an id', () => {
		expect(closureIdOf({ closureId: '0f8fad5b-d9cb-469f-a165-70867728950e' })).toBe('0f8fad5b-d9cb-469f-a165-70867728950e');
		expect(closureIdOf({ closureId: 'christmas' })).toBeNull();
	});
});
