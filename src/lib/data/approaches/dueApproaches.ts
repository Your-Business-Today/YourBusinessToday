import { shareForThisSending } from './sendingHours';

/** What the hourly sending may take, by the firm each email is addressed to: those whose day has come first, then the other lined up emails, then, with automatic sending on, the rest of Ready to send. */
export type DueApproaches = { inOrder: string[]; timedCount: number };

/** Who lined up each email waiting to go, and the moment each that was given a day may go. */
export type LinedUpEmails = { linedUpBy: Map<string, string | null>; sendOnByFirm: Map<string, string> };

/** Which emails are due at this moment, each list in ranked order; an email whose day has not come is held back. */
export function dueApproachesAt(now: Date, emailOrder: string[], { linedUpBy, sendOnByFirm }: LinedUpEmails, isAutomatic: boolean): DueApproaches {
	const isHeld = (emailedFirm: string) => new Date(sendOnByFirm.get(emailedFirm) ?? now).getTime() > now.getTime();
	const linedUp = emailOrder.filter((emailedFirm) => linedUpBy.has(emailedFirm) && !isHeld(emailedFirm));
	const timed = linedUp.filter((emailedFirm) => sendOnByFirm.has(emailedFirm));
	const untimed = linedUp.filter((emailedFirm) => !sendOnByFirm.has(emailedFirm));
	const rest = isAutomatic ? emailOrder.filter((emailedFirm) => !linedUpBy.has(emailedFirm)) : [];
	return { inOrder: [...timed, ...untimed, ...rest], timedCount: timed.length };
}

/**
 * How many this sending takes: the emails whose day and time have come go together in the first sending after it, as
 * far as today's room allows; the rest are spread over the sendings left, so the day's limit is never passed.
 */
export function shareOfDue({ inOrder, timedCount }: DueApproaches, roomToday: number, sendingsLeft: number): number {
	const timedShare = Math.min(timedCount, roomToday);
	return Math.max(timedShare, shareForThisSending(inOrder.length, roomToday, sendingsLeft));
}
