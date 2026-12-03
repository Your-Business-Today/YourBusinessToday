import { describe, expect, it } from 'vitest';
import { describeMeetingTime, meetingDaysOf, offeredDays, openMeetingSlots } from './meetingSlots';

const wednesdayEvening = new Date('2026-12-02T19:00:00Z');

describe('offeredDays', () => {
	it('starts two working days ahead and offers ten working days, skipping the weekends', () => {
		const days = offeredDays(wednesdayEvening);
		expect(days[0]).toBe('2026-12-04');
		expect(days).toHaveLength(10);
		expect(days).not.toContain('2026-12-05');
		expect(days).not.toContain('2026-12-06');
	});
});

describe('openMeetingSlots', () => {
	it('offers each start time on a UK clock, which in winter is the same as UTC', () => {
		const slots = openMeetingSlots(wednesdayEvening, []);
		expect(slots.slice(0, 4)).toEqual(['2026-12-04T10:00:00.000Z', '2026-12-04T11:30:00.000Z', '2026-12-04T14:00:00.000Z', '2026-12-04T15:30:00.000Z']);
		expect(slots).toHaveLength(40);
	});

	it('reads summer time, when ten on a UK clock is nine in UTC', () => {
		const slots = openMeetingSlots(new Date('2027-06-01T08:00:00Z'), []);
		expect(slots[0]).toBe('2027-06-03T09:00:00.000Z');
	});

	it('leaves out a time another prospect has booked', () => {
		const slots = openMeetingSlots(wednesdayEvening, ['2026-12-04T10:00:00+00:00']);
		expect(slots).not.toContain('2026-12-04T10:00:00.000Z');
		expect(slots).toHaveLength(39);
	});
});

describe('meetingDaysOf', () => {
	it('groups the free times under the UK day they fall on', () => {
		const days = meetingDaysOf(['2026-12-04T10:00:00.000Z', '2026-12-04T14:00:00.000Z', '2026-12-07T10:00:00.000Z']);
		expect(days).toEqual([
			{ heading: 'Friday 4 December', slots: ['2026-12-04T10:00:00.000Z', '2026-12-04T14:00:00.000Z'] },
			{ heading: 'Monday 7 December', slots: ['2026-12-07T10:00:00.000Z'] }
		]);
	});

	it('says a meeting as a day and a UK time', () => {
		expect(describeMeetingTime('2027-06-03T09:00:00.000Z')).toBe('Thursday 3 June at 10:00');
	});
});
