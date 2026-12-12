/** The ranges and choices of holiday on the staff register (migration 0358), stated once for the service and the form. */
export const leaveLimits = {
	mostAllowanceDays: 100,
	mostCarriedDays: 100,
	halfDay: 0.5,
	reason: 500,
	note: 500,
	lastStartDayOfMonth: 28,
	monthsInYear: 12,
	fullTimeWorkingDays: 5,
	statutoryWeeks: 5.6,
	statutoryCapDays: 28
} as const;

export const dayParts = ['whole', 'morning', 'afternoon'] as const;

export type DayPart = (typeof dayParts)[number];

export const wholeDays: DayPart = 'whole';

export const dayPartLabels: Record<DayPart, string> = {
	whole: 'Whole days',
	morning: 'Morning only',
	afternoon: 'Afternoon only'
};

export const leaveDecisions = ['approved', 'refused', 'withdrawn', 'cancelled'] as const;

export type LeaveDecision = (typeof leaveDecisions)[number];

/** Where a request stands: waiting for its approver, or what became of it. */
export type LeaveStanding = 'waiting' | LeaveDecision;

export const leaveStandingLabels: Record<LeaveStanding, string> = {
	waiting: 'Waiting',
	approved: 'Approved',
	refused: 'Refused',
	withdrawn: 'Withdrawn',
	cancelled: 'Cancelled'
};

/** The days of the week, Monday 1 to Sunday 7, as the register keeps a working pattern. */
export const weekdays = [1, 2, 3, 4, 5, 6, 7] as const;

export const weekdayLabels = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;

export const mondayToFriday = [1, 2, 3, 4, 5];

const mondayNumber = 1;

export function weekdayLabelOf(weekday: number): string {
	return weekdayLabels[weekday - mondayNumber];
}
