/** How a company's receptionist minutes moved: bought by an invoice of its billing schedule, a one-off top-up, or a call. */
export const MinuteEntryKinds = { bundle: 'bundle', topUp: 'top_up', call: 'call' } as const;

export type MinuteEntryKind = (typeof MinuteEntryKinds)[keyof typeof MinuteEntryKinds];

/** How each kind of entry reads on the ledger. */
export const minuteEntryKindWords: Record<MinuteEntryKind, string> = {
	bundle: 'Bought by its billing schedule',
	top_up: 'One-off top-up',
	call: 'Call answered'
};

/** One entry of a company's minutes ledger: minutes added are above zero, minutes a call took are at or below zero. */
export type MinuteEntry = {
	id: string;
	kind: MinuteEntryKind;
	minutes: number;
	invoiceId: string | null;
	callSeconds: number | null;
	recordedAt: string;
};

/** The line of a company's billing schedule that buys its minutes: how many each invoice buys, and at what price. */
export type MinutesLine = { scheduleTitle: string; minutesEachInvoice: number; pricePerMinute: number };

/** A company's receptionist minutes: what it holds, the line that buys them, and its latest entries, newest first. */
export type ReceptionistMinutes = {
	organisationName: string;
	minutesLeft: number;
	minutesLine: MinutesLine | null;
	entries: MinuteEntry[];
};

/** The fields the Minutes tab's top-up form posts. */
export const minutesFormFields = { minutes: 'minutes' } as const;

/** The limits of a minutes column (migration 0508), stated once for the service and the forms. */
export const receptionistMinuteLimits = { fewestMinutes: 1, mostMinutes: 1_000_000 } as const;

/** The minutes as given, a whole number within the limits, or why they cannot be kept: never rounded. */
export function validateMinutes(fieldName: string, candidate: unknown): number | string {
	const minutes = typeof candidate === 'string' && candidate.trim() !== '' ? Number(candidate) : candidate;
	const { fewestMinutes, mostMinutes } = receptionistMinuteLimits;
	const isWholeNumber = typeof minutes === 'number' && Number.isInteger(minutes);
	if (!isWholeNumber) return `${fieldName} is a whole number of minutes, such as 500; ${String(candidate)} was given.`;
	const isWithinLimits = minutes >= fewestMinutes && minutes <= mostMinutes;
	if (!isWithinLimits) return `${fieldName} is from ${fewestMinutes} to ${mostMinutes} minutes; ${minutes} was given.`;
	return minutes;
}
