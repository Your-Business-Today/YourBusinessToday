import { wholeDays, type DayPart, type LeaveStanding } from './leaveRules';

/** The days a request asks for, as a request or a new one gives them. */
export type LeaveDays = { firstDay: string; lastDay: string; dayPart: DayPart };

/** One request for days off, and where it stands. */
export type LeaveRequest = LeaveDays & {
	id: string;
	staffMemberId: string;
	daysCounted: number;
	note: string;
	requestedAt: string;
	standing: LeaveStanding;
	decisionReason: string;
	decidedAt: string | null;
};

const waiting: LeaveStanding = 'waiting';
const approved: LeaveStanding = 'approved';

/** Whether the days are whole days rather than a morning or an afternoon. */
export function isWholeDays(days: LeaveDays): boolean {
	return days.dayPart === wholeDays;
}

/** Whether the request still waits for its approver. */
export function isWaiting(request: LeaveRequest): boolean {
	return request.standing === waiting;
}

/** Whether the request still holds days: waiting for its approver, or approved. */
export function isStanding(request: LeaveRequest): boolean {
	return isWaiting(request) || request.standing === approved;
}

/** Whether two requests claim the same time: shared days, unless they are the morning and the afternoon of one day. */
export function doLeaveDaysOverlap(first: LeaveDays, second: LeaveDays): boolean {
	const isSharingDays = first.firstDay <= second.lastDay && second.firstDay <= first.lastDay;
	if (!isSharingDays) return false;
	const isEachAPartDay = first.dayPart !== wholeDays && second.dayPart !== wholeDays;
	return !isEachAPartDay || first.dayPart === second.dayPart;
}

/** Whether new days clash with any request that still holds days. */
export function clashesWithStandingLeave(days: LeaveDays, requests: LeaveRequest[]): boolean {
	return requests.some((request) => isStanding(request) && doLeaveDaysOverlap(days, request));
}

/** Whether the request can still be withdrawn or cancelled on the day: it holds days and its first day has not passed. */
export function canStillBeCalledOff(request: LeaveRequest, today: string): boolean {
	return isStanding(request) && request.firstDay >= today;
}
