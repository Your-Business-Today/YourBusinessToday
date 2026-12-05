import { sendingHoursInWords } from './sendingHours';

/** What a lining up or a standing down did: how many emails were lined up, and how many taken back out. */
export type LineUpOutcome = { linedUp: number; stoodDown: number };

export const notLinedUp = {
	notReady: 'That firm has no email at Ready to send, so there is nothing to line up. Nothing was changed.'
} as const;

/** When the lined up emails go, for the page and the connector. */
export const whenLinedUpGoes = `Lined up emails go out ${sendingHoursInWords}, in ranked order and within the day's limit.`;

/** The outcome in a sentence, as the page says it straight after the button. */
export function describeLineUp({ linedUp, stoodDown }: LineUpOutcome): string {
	if (stoodDown > 0) return `${stoodDown} stood down: still at Ready to send, and not going until lined up again.`;
	if (linedUp === 0) return 'Nothing more was lined up: it was lined up already, or today has no room left.';
	return `${linedUp} lined up. ${whenLinedUpGoes}`;
}

/** How the hourly sending stands at Ready to send: what is lined up, whether the rest follows, and when the next sending is. */
export type LinedUpStanding = { linedUpCount: number; isAutomatic: boolean; nextSending: string };

/** What will go and when, in a sentence above the list, so nobody has to guess what a button would send. */
export function describeLinedUpStanding({ linedUpCount, isAutomatic, nextSending }: LinedUpStanding): string {
	const hourly = `The next sending is ${nextSending}; they go out hourly in ranked order, within the day's limit.`;
	if (isAutomatic) return `Automatic sending is on, so every email here goes out without being lined up, the lined up ones first. ${hourly}`;
	if (linedUpCount === 0) return 'Nothing is lined up, so nothing will be sent. Line up the emails you are happy with and they go out hourly.';
	return `Only the ${linedUpCount} lined up will be sent; the drafted ones wait until a person lines them up. ${hourly}`;
}

/** The same in a few words, for the one line the sending bar has room for. */
export function describeStandingBriefly({ linedUpCount, isAutomatic, nextSending }: LinedUpStanding): string {
	if (isAutomatic) return `Automatic sending is on. Next sending ${nextSending}.`;
	if (linedUpCount === 0) return 'Nothing is lined up, so nothing will be sent.';
	return `Next sending ${nextSending}.`;
}
