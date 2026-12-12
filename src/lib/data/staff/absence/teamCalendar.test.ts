import { describe, expect, it } from 'vitest';
import { teamCalendarOf } from './teamCalendar';
import type { StaffMember } from '../staffDetails';

const priya = { id: 'priya', fullName: 'Priya Nair', workingWeekdays: [1, 2, 3, 4, 5] } as StaffMember;

describe('teamCalendarOf', () => {
	it('marks the working days someone is away and the bank holidays, and nothing else', () => {
		const calendar = teamCalendarOf('2026-12', [priya], [{ staffMemberId: 'priya', firstDay: '2026-12-24', lastDay: '2026-12-29' }]);
		expect(calendar.days).toHaveLength(31);
		expect(calendar.days.filter((day) => day.isBankHoliday).map((day) => day.day)).toEqual(['2026-12-25', '2026-12-28']);
		expect(calendar.rows[0].offDays).toEqual(['2026-12-24', '2026-12-29']);
	});
});
