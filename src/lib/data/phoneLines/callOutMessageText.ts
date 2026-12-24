import type { CallReport } from './callReport';
import { callerNameDetails, isUrgentCall, ukLocalNumber } from './callReportWords';

const callbackDetail = 'callback_number';
const placeDetail = 'site_or_property';
const withheldCaller = 'withheld';
const longestText = 1450;
const cutMark = '…';

function detailOf(report: CallReport, names: string[]): string {
	return names.map((name) => (report.details[name] ?? '').trim()).find((value) => value !== '') ?? '';
}

function callbackWords(report: CallReport): string {
	const callback = detailOf(report, [callbackDetail]);
	if (callback !== '') return `on ${callback}`;
	return report.caller === withheldCaller ? 'from a withheld number' : `on ${ukLocalNumber(report.caller)}`;
}

function whoWords(report: CallReport): string {
	const name = detailOf(report, callerNameDetails);
	return [name === '' ? 'a caller' : name, callbackWords(report)].join(' ');
}

function withinOneText(words: string): string {
	return words.length <= longestText ? words : `${words.slice(0, longestText - cutMark.length)}${cutMark}`;
}

/** The message with an engineer's own link after it, which the message's length leaves room for. */
export function withCallOutLink(message: string, link: string): string {
	return `${message} Accept it, or see who has: ${link}`;
}

/** The text a call-out team gets with each message Ellie takes, so whoever is free can ring the caller back. */
export function callOutMessageText(lineName: string, report: CallReport): string {
	const place = detailOf(report, [placeDetail]);
	const parts = [
		`${lineName}: ${isUrgentCall(report) ? 'URGENT ' : ''}message Ellie took from ${whoWords(report)}.`,
		place === '' ? '' : `At ${place}.`,
		report.summary.trim()
	];
	return withinOneText(parts.filter((part) => part !== '').join(' '));
}
