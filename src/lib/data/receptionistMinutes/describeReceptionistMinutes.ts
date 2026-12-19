import { formatPoundsAndPence } from '$lib/data/books/money';
import type { MinutesLine, ReceptionistMinutes } from './receptionistMinutes';

/** A company's minutes in words: how many it holds, and what buys them. */
export type MinutesInWords = { headline: string; buying: string; atNone: string };

const noMinutes = 0;

const oneMinute = 1;

function minutesInWords(minutes: number): string {
	return minutes === oneMinute ? '1 minute' : `${minutes.toLocaleString('en-GB')} minutes`;
}

function buyingInWords(line: MinutesLine | null): string {
	if (line === null) return 'No billing schedule buys minutes yet: tick "Buys receptionist minutes" on a line of a schedule on the Billing tab.';
	const price = formatPoundsAndPence(line.pricePerMinute);
	const bought = minutesInWords(line.minutesEachInvoice);
	return `${line.scheduleTitle} buys ${bought} with each invoice, at ${price} a minute. Minutes not used carry forward and never expire.`;
}

/** The Minutes tab and the connector's reading of a company's receptionist minutes. */
export function describeReceptionistMinutes(minutes: ReceptionistMinutes): MinutesInWords {
	const isOut = minutes.minutesLeft <= noMinutes;
	const headline = isOut ? 'No receptionist minutes left' : `${minutesInWords(minutes.minutesLeft)} left`;
	const atNone = isOut
		? 'The receptionist is not answering: calls ring the team, then go to voicemail, until minutes are bought.'
		: 'With none left, calls ring the team, then go to voicemail. No minute is ever billed beyond those bought.';
	return { headline, buying: buyingInWords(minutes.minutesLine), atNone };
}

/** One entry's minutes as the ledger shows them: added with a plus, taken with a minus. */
export function entryMinutesInWords(minutes: number): string {
	return minutes > noMinutes ? `+${minutes.toLocaleString('en-GB')}` : `${minutes.toLocaleString('en-GB')}`;
}

/** How long a call lasted, as the ledger shows it, such as 3m 05s. */
export function callLengthInWords(callSeconds: number | null): string {
	if (callSeconds === null) return '';
	const secondsInAMinute = 60;
	const wholeMinutes = Math.floor(callSeconds / secondsInAMinute);
	const seconds = String(callSeconds % secondsInAMinute).padStart(2, '0');
	return `${wholeMinutes}m ${seconds}s`;
}
