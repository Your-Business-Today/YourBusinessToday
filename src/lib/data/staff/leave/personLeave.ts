import type { LeaveBalance } from './leaveBalance';
import type { LeaveRequest } from './leaveRequest';
import type { LeaveSettings } from './leaveSettings';
import type { TakenAndBooked } from './leaveTaken';
import type { LeaverHoliday } from './leaverHoliday';
import type { StaffMember } from '../staffDetails';

/** One person's holiday as the reader sees it: the year's balance, taken and booked, what a leaver is owed, every request, and what the reader may do. */
export type PersonLeave = {
	member: StaffMember;
	settings: LeaveSettings;
	balance: LeaveBalance;
	taken: TakenAndBooked;
	leaver: LeaverHoliday | null;
	requests: LeaveRequest[];
	canAsk: boolean;
	canDecide: boolean;
	isDirector: boolean;
	isOwn: boolean;
};

/** A request waiting for the reader to decide, with whose it is. */
export type WaitingLeave = { member: StaffMember; request: LeaveRequest };
