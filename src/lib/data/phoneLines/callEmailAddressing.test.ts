import { describe, expect, it } from 'vitest';
import { addressCallEmail, callEmailSubject } from './callEmailAddressing';
import { endOfCallMessage, parseCallReport } from './callReport';
import { endOfCallReportFor, jewelLines } from './jewelLines.fixture';

const [emergencyLine, propertyServeLine, passiveFireLine, bespokeBuildLine, receptionLine] = jewelLines;

function reportFor(line: (typeof jewelLines)[number], details: Record<string, unknown>, endedReason?: string) {
	const message = endOfCallMessage(endOfCallReportFor(line, details, endedReason));
	if (message === null) throw new Error('not an end-of-call report');
	return parseCallReport(message);
}

function emailFor(line: (typeof jewelLines)[number], details: Record<string, unknown>, endedReason?: string) {
	const report = reportFor(line, details, endedReason);
	const addressing = addressCallEmail(line, report);
	return { ...addressing, subject: callEmailSubject(line.companyName, report, addressing) };
}

describe('who each line’s call email goes to, as the live mailer sends it', () => {
	const cases = [
		{ line: emergencyLine, to: 'info@jewelps.co.uk', subject: 'URGENT - Jewel Property Serve call message from Craig (as heard)' },
		{ line: propertyServeLine, to: 'info@jewelps.co.uk', subject: 'URGENT - Jewel Property Serve call message from Craig (as heard)' },
		{ line: passiveFireLine, to: 'info@jewelpfp.co.uk', subject: 'URGENT - Jewel Passive Fire Protection call message from Craig (as heard)' },
		{ line: bespokeBuildLine, to: 'info@jewelenterprises.co.uk', subject: 'URGENT - Jewel Bespoke Build call message from Craig (as heard)' },
		{ line: receptionLine, to: 'info@jewelenterprises.co.uk', subject: 'URGENT - Jewel Enterprises call message from Craig (as heard)' }
	];

	it.each(cases)('line $line.lineCode emails $to', ({ line, to, subject }) => {
		const email = emailFor(line, { caller_name: 'Craig', urgent: 'yes', reason: 'A leak' });
		expect(email).toEqual({ to, copyTo: null, team: null, subject });
	});

	it('sends a message for a team with its own mailbox there, the line’s mailbox copied in', () => {
		const email = emailFor(propertyServeLine, { message_for: 'Accounts', jewel_company: 'JPS' });
		expect(email).toEqual({
			to: 'accounts@jewelps.co.uk',
			copyTo: 'info@jewelps.co.uk',
			team: 'accounts',
			subject: 'Jewel Property Serve call message for accounts for JPS'
		});
	});

	it('copies nobody in when the team’s mailbox is the line’s own', () => {
		expect(emailFor(propertyServeLine, { message_for: 'admin' })).toMatchObject({ to: 'info@jewelps.co.uk', copyTo: null });
	});

	it('leaves a message for a team the line has no mailbox for with the line', () => {
		expect(emailFor(passiveFireLine, { message_for: 'quotes' })).toMatchObject({ to: 'info@jewelpfp.co.uk', team: null });
	});

	it('says a transfer was tried, never that the call was answered', () => {
		const email = emailFor(passiveFireLine, { callerName: 'Ann', urgent: true }, 'assistant-forwarded-call');
		expect(email.subject).toBe('URGENT - Jewel Passive Fire Protection call message from Ann (as heard) (transfer tried)');
	});
});

describe('reading the agent’s report', () => {
	it('takes the call details from structured outputs as well, with the summary left out of them', () => {
		const message = endOfCallReportFor(receptionLine, { call_summary: 'Short.' });
		message.message.analysis = { summary: '', structuredData: { call_summary: 'Short.' } };
		Object.assign(message.message.analysis, { structuredOutputs: { one: { name: 'reason', result: { kind: 'leak' } } } });
		const report = parseCallReport(endOfCallMessage(message) ?? {});
		expect(report.summary).toBe('Short.');
		expect(report.details).toEqual({ reason: '{"kind":"leak"}' });
	});

	it('leaves every message but the end-of-call report', () => {
		expect(endOfCallMessage({ message: { type: 'status-update' } })).toBeNull();
		expect(endOfCallMessage(null)).toBeNull();
	});
});
