import type { CallReport } from './callReport';
import { callerNameDetails, callOutcomeInWords, forwardedCallOutcome } from './callReportWords';
import type { PhoneLine } from './phoneLine';

/** Who a call email goes to: a team's own mailbox with the line's copied in, or the line's mailbox alone. */
export type CallEmailAddressing = { to: string; copyTo: string | null; team: string | null };

/** The detail the agent names the team a message is for under, such as admin, accounts or quotes. */
const messageForDetail = 'message_for';
const companyForDetails = ['jewel_company', 'company_for'];
const urgentDetail = 'urgent';
const urgentAnswer = /^(yes|true)$/i;

function teamMailboxFor(line: PhoneLine, team: string): string | null {
	const teamMailbox = line.teamMailboxes.find((mailbox) => mailbox.team === team);
	return teamMailbox === undefined ? null : teamMailbox.mailbox;
}

/** Where the email for a call goes: a message for a team with its own mailbox goes there, the line's mailbox copied in. */
export function addressCallEmail(line: PhoneLine, report: CallReport): CallEmailAddressing {
	const team = (report.details[messageForDetail] ?? '').trim().toLowerCase();
	const teamMailbox = teamMailboxFor(line, team);
	if (teamMailbox === null) return { to: line.mailbox, copyTo: null, team: null };
	const copyTo = teamMailbox === line.mailbox ? null : line.mailbox;
	return { to: teamMailbox, copyTo, team };
}

function firstDetail(report: CallReport, names: string[]): string {
	return names.map((name) => report.details[name] ?? '').find((value) => value !== '') ?? '';
}

/** The subject the team sees first: urgent first, then the company, the team, who rang as heard and who it was for. */
export function callEmailSubject(companyName: string, report: CallReport, addressing: CallEmailAddressing): string {
	const callerName = firstDetail(report, callerNameDetails);
	const companyFor = firstDetail(report, companyForDetails);
	const isUrgent = urgentAnswer.test(firstDetail(report, [urgentDetail]));
	const isForwarded = callOutcomeInWords(report.endedReason) === forwardedCallOutcome;
	const parts = [
		isUrgent ? 'URGENT -' : '',
		`${companyName} call message`,
		addressing.team === null ? '' : `for ${addressing.team}`,
		callerName === '' ? '' : `from ${callerName} (as heard)`,
		companyFor === '' ? '' : `for ${companyFor}`,
		isForwarded ? '(transfer tried)' : ''
	];
	return parts.filter((part) => part !== '').join(' ');
}

/** The subject of the copy sent to the line's mailbox when the intended mailbox refused the email. */
export function undeliveredCallEmailSubject(refusedMailbox: string, subject: string): string {
	return `[Could not deliver to ${refusedMailbox}] ${subject}`;
}
