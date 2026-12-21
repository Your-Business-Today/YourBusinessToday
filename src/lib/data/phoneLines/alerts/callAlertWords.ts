import { formatUkDateTime } from '$lib/data/britishDate';
import { endingWords } from '../archivedCall';
import type { LineAlert } from './callAlertPlan';

function lineWords(alert: LineAlert): string {
	return `line ${alert.line.lineCode} (${alert.line.lineName})`;
}

/** The alert email's subject: what went wrong on which of the company's lines today. */
export function callAlertSubject(alert: LineAlert): string {
	const failedCount = alert.failedCalls.length;
	const failedWords = failedCount === 1 ? '1 call failed' : `${failedCount} calls failed`;
	const what = [failedCount > 0 ? failedWords : '', alert.isQuiet ? 'no calls today' : ''].filter((part) => part !== '');
	return `${alert.line.companyName} phone ${lineWords(alert)}: ${what.join(' and ')}`;
}

function failedCallLine(call: LineAlert['failedCalls'][number]): string {
	return `- ${formatUkDateTime(call.startedAt)}: ${endingWords(call.endedReason)}`;
}

/** The alert email's text: each failed call with how it ended, and a quiet line named as such, with where to look. */
export function callAlertText(alert: LineAlert, callsPageAddress: string): string {
	const failedPart = alert.failedCalls.length === 0 ? [] : [`These calls to ${lineWords(alert)} failed today:`, ...alert.failedCalls.map(failedCallLine), ''];
	const quietPart = alert.isQuiet
		? [`${lineWords(alert)} took no calls today, a working day. Ring it to check callers can get through.`, '']
		: [];
	return [...failedPart, ...quietPart, `Every call is on ${callsPageAddress}`].join('\n');
}
