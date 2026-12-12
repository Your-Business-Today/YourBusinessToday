import type { CustomerRow, ScheduleRow } from './customerRows';

/** A schedule the run would raise today: what for, whose, what it comes to, and the address it is emailed to when it sends by itself. */
export type DueSchedule = { id: string; title: string; customer: string; amount: number; emailedTo: string | null };

/** The schedules running and due by today, each with the address its invoice goes to when it sends by itself, so the person sees who before pressing. */
export function dueSchedulesOf(schedules: ScheduleRow[], customers: CustomerRow[], today: string): DueSchedule[] {
	const due = schedules.filter((schedule) => !schedule.isPaused && schedule.nextInvoice <= today);
	return due.map((schedule) => {
		const email = customers.find((customer) => customer.id === schedule.customerId)?.email ?? '';
		const emailedTo = schedule.isSentByItself ? email : null;
		return { id: schedule.id, title: schedule.title, customer: schedule.customer, amount: schedule.amount, emailedTo };
	});
}

const noAddress = '';

/** What the run does with the schedule, in words: drafted, emailed to whom, or held because the customer has no email. */
export function describeDueSchedule(schedule: DueSchedule): string {
	if (schedule.emailedTo === null) return 'drafted, for you to issue';
	if (schedule.emailedTo === noAddress) return 'not raised, since the books hold no email for the customer';
	return `issued and emailed with its PDF to ${schedule.emailedTo}`;
}
