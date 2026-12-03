import { describe, expect, it } from 'vitest';
import { exitStepDueOn, type ExitStep, type ExitStepKind } from './exitSteps';
import { exitStepRefusal } from './exitStepRefusal';
import { writeExitStepEmail } from './exitStepEmails';
import type { ServiceEndConfirmation } from './serviceEndConfirmation';
import type { ServiceEndDates } from './serviceEndDates';

const dates: ServiceEndDates = {
	endsOn: '2026-12-31',
	noticeOn: '2026-12-01',
	lastInvoiceOn: '2026-12-01',
	exportUntil: '2027-01-30',
	finalExportBy: '2027-01-15',
	deletionOn: '2027-02-14',
	accountsCloseOn: '2027-01-30',
	deletionDaysAfterExport: 30
};

const sent: ServiceEndConfirmation = {
	id: 'confirmation-1',
	organisationId: 'org-client',
	endsOn: dates.endsOn,
	state: 'sent',
	heldReason: '',
	dates,
	recipient: { contactId: 'contact-jo', name: 'Jo Prentice', email: 'jo@prentice.example' },
	email: { subject: 'Confirmation', paragraphs: ['Hi Jo,'] },
	recordedAt: '2026-12-01T09:00:00Z',
	sentAt: '2026-12-01T10:00:00Z'
};

const taken = (kind: ExitStepKind): ExitStep => ({
	id: `step-${kind}`, confirmationId: sent.id, kind, doneOn: '2027-01-10', doneBy: null, detail: 'Shared folder', recipientEmail: null, email: null, sentAt: null
});

const ask = (kind: ExitStepKind, today: string, steps: ExitStep[] = [], detail = '') => ({ confirmation: sent, steps, kind, today, detail });

describe('the steps that follow a sent confirmation', () => {
	it('reminds the client ten days before the self-service export closes', () => {
		expect(exitStepDueOn('export_reminder', dates)).toBe('2027-01-20');
	});

	it('takes nothing for a confirmation the client was never sent', () => {
		const held = { ...sent, state: 'held' as const };
		expect(exitStepRefusal({ ...ask('export_reminder', '2027-01-20'), confirmation: held })).toMatch(/has not been sent/);
	});

	it('closes the accounts on their day and not before', () => {
		expect(exitStepRefusal(ask('accounts_closed', '2027-01-29'))).toMatch(/close on 30 January 2027, not before/);
		expect(exitStepRefusal(ask('accounts_closed', '2027-01-30'))).toBeNull();
	});

	it('asks where the final export is before recording it', () => {
		expect(exitStepRefusal(ask('final_export', '2027-01-10'))).toMatch(/where the client finds/);
		expect(exitStepRefusal(ask('final_export', '2027-01-10', [], 'https://files.example/export'))).toBeNull();
	});

	it('records no deletion before the final export, nor before the day the client was given', () => {
		expect(exitStepRefusal(ask('data_deleted', '2027-02-20', [], 'The database'))).toMatch(/final export has not been recorded/);
		expect(exitStepRefusal(ask('data_deleted', '2027-02-13', [taken('final_export')], 'The database'))).toMatch(/may ask us to keep it/);
		expect(exitStepRefusal(ask('data_deleted', '2027-02-14', [taken('final_export')], 'The database'))).toBeNull();
	});

	it('takes each step once', () => {
		expect(exitStepRefusal(ask('final_export', '2027-01-12', [taken('final_export')], 'Again'))).toBe('It was already done on 10 January 2027.');
	});
});

describe('the emails the steps send', () => {
	const addressee = { contactName: 'Jo Prentice', organisationName: 'Prentice Glass' };

	it('reminds the client of the day the export closes', () => {
		const email = writeExitStepEmail('export_reminder', { addressee, dates, doneOn: '2027-01-20', detail: '' });
		expect(email?.subject).toBe('Your Business Today: your self-service export closes on 30 January 2027');
		expect(email?.paragraphs[0]).toBe('Hi Jo,');
	});

	it('certifies the deletion with what was deleted and when the backups expire', () => {
		const email = writeExitStepEmail('data_deleted', { addressee, dates, doneOn: '2027-02-14', detail: 'The portal database and its files.' });
		expect(email?.subject).toBe('Your Business Today: certificate of deletion for Prentice Glass');
		expect(email?.paragraphs).toContain('What was deleted: The portal database and its files.');
		expect(email?.paragraphs).toContain('Backup copies expire by 21 March 2027.');
	});

	it('sends nothing when the accounts close', () => {
		expect(writeExitStepEmail('accounts_closed', { addressee, dates, doneOn: '2027-01-30', detail: '' })).toBeNull();
	});
});
