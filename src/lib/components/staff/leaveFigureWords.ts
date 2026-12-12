import { formatBritishDate } from '$lib/data/britishDate';
import type { PersonLeave } from '$lib/data/staff/leave/personLeave';
import type { LeaverHoliday } from '$lib/data/staff/leave/leaverHoliday';
import { daysInWords } from './leaveWords';

/** What a leaver is owed at their leaving date, or how far they have overtaken. */
export function leaverLine(leaver: LeaverHoliday): string {
	const { accruedDays, takenDays, owedDays } = leaver;
	const leaving = `Leaving ${formatBritishDate(leaver.leavingDate)}: accrued ${daysInWords(accruedDays)}, taken ${daysInWords(takenDays)}`;
	if (owedDays < 0) return `${leaving}. Overtaken by ${daysInWords(-owedDays)}, which may be taken back from final pay.`;
	return `${leaving}. Owed ${daysInWords(owedDays)}, paid in their final pay.`;
}

/** The lines beneath the balance: approved holiday taken and booked, and what a leaver is owed. */
export function takenLines(leave: PersonLeave): string[] {
	const { takenDays, bookedDays } = leave.taken;
	const taken = `Of the approved: taken ${daysInWords(takenDays)}, booked ${daysInWords(bookedDays)}.`;
	if (leave.leaver === null) return [taken];
	return [taken, leaverLine(leave.leaver)];
}
