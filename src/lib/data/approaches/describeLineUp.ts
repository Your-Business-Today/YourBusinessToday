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
