import { describe, expect, it } from 'vitest';
import { validateSendOn } from './sendOnDay';

const tuesdayNight = new Date('2026-12-15T22:00:00Z');

describe('the day and time a lined up email waits until', () => {
	it.each([
		['no day', { date: '', time: '' }, { sendOn: null }],
		['a day alone, at the first sending hour', { date: '2026-12-21', time: '' }, { sendOn: '2026-12-21T09:00:00.000Z' }],
		['a day and a UK time in winter', { date: '2026-12-21', time: '10:30' }, { sendOn: '2026-12-21T10:30:00.000Z' }],
		['a day and a UK time in summer', { date: '2027-06-14', time: '09:00' }, { sendOn: '2027-06-14T08:00:00.000Z' }]
	])('reads %s', (_case, asked, expected) => {
		expect(validateSendOn(asked, tuesdayNight)).toEqual(expected);
	});

	it.each([
		['a time with no day', { date: '', time: '09:00' }, 'without a day'],
		['a day that is not a date', { date: '21/12/2026', time: '' }, 'YYYY-MM-DD'],
		['a day the calendar does not have', { date: '2027-02-30', time: '' }, 'YYYY-MM-DD'],
		['a time that is not a time', { date: '2026-12-21', time: '25:00' }, 'HH:MM'],
		['a time the clocks skip', { date: '2027-03-28', time: '01:30' }, 'clocks go forward'],
		['a moment already passed', { date: '2026-12-15', time: '09:00' }, 'already passed']
	])('refuses %s', (_case, asked, refusal) => {
		expect(validateSendOn(asked, tuesdayNight)).toContain(refusal);
	});
});
