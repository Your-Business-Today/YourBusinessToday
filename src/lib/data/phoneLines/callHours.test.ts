import { describe, expect, it } from 'vitest';
import { callHoursWords, takesCallsAt } from './callHours';
import { validateCallHours } from './callHoursRules';
import { phoneLineRefusals } from './phoneLineRefusals';

const weekdays = { from: '09:00', until: '17:00', isEveryDay: false };
const everyDay = { ...weekdays, isEveryDay: true };
const shutdown = [{ id: 'shutdown', firstDay: '2026-12-15', lastDay: '2026-12-15', reason: 'Shutdown' }];

describe('the hours someone takes calls from the receptionist', () => {
	it.each([
		['in their hours on a weekday', weekdays, [], '2026-12-15T09:00:00Z', true],
		['as their hours end', weekdays, [], '2026-12-15T17:00:00Z', false],
		['before their hours', weekdays, [], '2026-12-15T08:59:00Z', false],
		['by the UK clock in summer', weekdays, [], '2026-07-14T08:30:00Z', true],
		['at a weekend', weekdays, [], '2026-12-19T10:00:00Z', false],
		['at a weekend, every day', everyDay, [], '2026-12-19T10:00:00Z', true],
		['on a bank holiday', weekdays, [], '2026-12-25T10:00:00Z', false],
		['on a bank holiday, every day', everyDay, [], '2026-12-25T10:00:00Z', true],
		['on a day the line is closed, every day', everyDay, shutdown, '2026-12-15T10:00:00Z', false],
		['with no hours held', null, [], '2026-12-15T10:00:00Z', false]
	])('%s', (_, hours, closures, moment, isTaking) => {
		expect(takesCallsAt(hours, closures, new Date(moment))).toBe(isTaking);
	});

	it.each([
		['none', {}, null],
		['weekday hours', { passedOnFrom: '09:00', passedOnUntil: '17:00' }, weekdays],
		['hours every day', { passedOnFrom: '09:00', passedOnUntil: '17:00', isPassedOnEveryDay: 'on' }, everyDay],
		['a start alone', { passedOnFrom: '09:00' }, phoneLineRefusals.callHoursNotTimes],
		['every day with no hours', { isPassedOnEveryDay: 'true' }, phoneLineRefusals.callHoursNotTimes],
		['an hour past midnight', { passedOnFrom: '09:00', passedOnUntil: '24:00' }, phoneLineRefusals.callHoursNotTimes],
		['an end before the start', { passedOnFrom: '17:00', passedOnUntil: '09:00' }, phoneLineRefusals.callHoursEndBeforeTheyStart],
		['every day neither yes nor no', { isPassedOnEveryDay: 'maybe' }, phoneLineRefusals.isPassedOnEveryDayNotYesOrNo]
	])('are checked when given as %s', (_, given, answer) => {
		expect(validateCallHours(given)).toEqual(answer);
	});

	it('are said in words', () => {
		expect(callHoursWords(weekdays)).toBe('Monday to Friday 09:00 to 17:00');
		expect(callHoursWords(everyDay)).toBe('every day 09:00 to 17:00');
	});
});
