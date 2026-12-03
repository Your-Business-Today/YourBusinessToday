import { describe, expect, it } from 'vitest';
import { writeServiceEndEmail } from './serviceEndEmail';

const dates = {
	endsOn: '2026-12-31',
	noticeOn: '2026-11-30',
	lastInvoiceOn: '2026-12-01',
	exportUntil: '2027-01-30',
	finalExportBy: '2027-01-15',
	deletionOn: '2027-02-14',
	accountsCloseOn: '2027-01-30',
	deletionDaysAfterExport: 30
};

const email = writeServiceEndEmail({ contactName: 'Jo Prentice', organisationName: 'Prentice Glass' }, dates);
const wording = email.paragraphs.join('\n\n');

describe('the end-of-service confirmation', () => {
	it('names the end date in its subject', () => {
		expect(email.subject).toBe('Your Business Today: confirmation that your service ends on 31 December 2026');
	});

	it('greets the contact by first name and names the organisation, the notice and the last invoice month', () => {
		expect(email.paragraphs[0]).toBe('Hi Jo,');
		expect(wording).toContain('the Run service for Prentice Glass ends on 31 December 2026, as you asked on 30 November 2026');
		expect(wording).toContain('no invoice will be raised after December 2026');
	});

	it('gives every date it commits to in full', () => {
		expect(wording).toContain('Until 30 January 2027, a manager of your organisation can export everything');
		expect(wording).toContain('By 15 January 2027 we will also send you a final full export');
		expect(wording).toContain('tell us in writing before 14 February 2027');
		expect(wording).toContain("Your people's portal accounts close on 30 January 2027.");
		expect(wording).toContain('If you want to come back before 14 February 2027');
	});

	it('signs off from the consulting inbox', () => {
		expect(email.paragraphs.at(-1)).toBe('Many thanks,\nYour Business Today\nconsulting@yourbusiness.today');
	});
});
