import { describe, expect, it } from 'vitest';
import { reminderAnswers, validateReminderAnswer } from '$lib/data/tradeReady/account/reminderAnswers';
import { tradeReadyReminderEmail } from './tradeReadyReminderEmail';

const statementDay = { key: 'statement:2027-01-19', kind: 'statement', dueOn: '2027-01-19', taxYear: '2026/27' } as const;
const quarterlyUpdate = { key: 'quarterlyUpdate:2027-02-07', kind: 'quarterlyUpdate', dueOn: '2027-02-07', taxYear: '2026/27' } as const;

describe('the reminder email', () => {
	it('names the date due tomorrow in the subject, as DD/MM/YYYY', () => {
		const { subject } = tradeReadyReminderEmail('sam@example.test', [statementDay], 'en');
		expect(subject).toBe('Reminder: Your CIS statement is due on 19/01/2027');
	});

	it('names every date due tomorrow, the guidance line and how to stop, in the person’s language', () => {
		const { text, to, headers } = tradeReadyReminderEmail('sam@example.test', [statementDay, quarterlyUpdate], 'pl');
		expect(to).toBe('sam@example.test');
		expect(text).toContain('Jutro:');
		expect(text).toContain('19/01/2027');
		expect(text).toContain('07/02/2027');
		expect(text).toContain('https://yourbusiness.today/tools/trade-ready/account');
		expect(headers).toEqual({ 'List-Unsubscribe': '<https://yourbusiness.today/tools/trade-ready/account>' });
	});
});

describe('the answer to reminders', () => {
	it('reads yes and no, and refuses anything else', () => {
		expect(validateReminderAnswer(reminderAnswers.yes)).toBe(true);
		expect(validateReminderAnswer(reminderAnswers.no)).toBe(false);
		expect(validateReminderAnswer('on')).toBeNull();
		expect(validateReminderAnswer(null)).toBeNull();
	});
});
