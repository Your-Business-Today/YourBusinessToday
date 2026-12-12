import { describe, expect, it } from 'vitest';
import type { CustomerRow, ScheduleRow } from './customerRows';
import { describeDueSchedule, dueSchedulesOf } from './billingRunPreview';

const customer: CustomerRow = { id: 'jewel', name: 'Jewel', contact: '', email: 'accounts@example.com', address: '', isArchived: false, invoiceCount: 0, owed: 0 };
const scheduleOf = (id: string, nextInvoice: string, isSentByItself: boolean, isPaused = false): ScheduleRow => ({
	id,
	customerId: 'jewel',
	customer: 'Jewel',
	title: id,
	amount: 100,
	howOften: 'Monthly',
	nextInvoice,
	isSentByItself,
	isPaused
});

describe('the schedules a billing run raises today', () => {
	it('lists the running schedules due by today, with the address each that sends by itself is emailed to', () => {
		const schedules = [scheduleOf('sends', '2026-12-01', true), scheduleOf('drafts', '2026-12-12', false), scheduleOf('later', '2026-12-13', true)];
		expect(dueSchedulesOf([...schedules, scheduleOf('paused', '2026-12-01', true, true)], [customer], '2026-12-12')).toEqual([
			{ id: 'sends', title: 'sends', customer: 'Jewel', amount: 100, emailedTo: 'accounts@example.com' },
			{ id: 'drafts', title: 'drafts', customer: 'Jewel', amount: 100, emailedTo: null }
		]);
	});

	it('says what the run does with each, held where the customer has no email', () => {
		const due = { id: 'x', title: 'x', customer: 'Jewel', amount: 1 };
		expect(describeDueSchedule({ ...due, emailedTo: 'a@example.com' })).toBe('issued and emailed with its PDF to a@example.com');
		expect(describeDueSchedule({ ...due, emailedTo: '' })).toMatch(/^not raised/);
		expect(describeDueSchedule({ ...due, emailedTo: null })).toBe('drafted, for you to issue');
	});
});
