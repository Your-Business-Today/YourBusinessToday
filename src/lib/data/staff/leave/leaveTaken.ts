import type { LeaveRequest } from './leaveRequest';
import type { LeaveYear } from './leaveYear';

/** The approved holiday of a leave year split at today: the days already taken and the days still booked. */
export type TakenAndBooked = { takenDays: number; bookedDays: number };

const approved = 'approved';

const totalDays = (requests: LeaveRequest[]) => requests.reduce((total, request) => total + request.daysCounted, 0);

/** Approved holiday whose first day has come counts as taken; the rest is booked. */
export function takenAndBooked(requests: LeaveRequest[], year: LeaveYear, today: string): TakenAndBooked {
	const { start, end } = year;
	const inYear = requests.filter((request) => request.firstDay >= start && request.firstDay <= end);
	const approvedInYear = inYear.filter((request) => request.standing === approved);
	return {
		takenDays: totalDays(approvedInYear.filter((request) => request.firstDay <= today)),
		bookedDays: totalDays(approvedInYear.filter((request) => request.firstDay > today))
	};
}
