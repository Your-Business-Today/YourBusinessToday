import { addDays } from '$lib/data/calendarDays';
import type { RenewalEntry } from './renewalEntry';

/** How many days ahead of its expiry a row warns its owner. */
export const renewalWarningDays = 30;

export const renewalStandings = { current: 'current', expiring: 'expiring', expired: 'expired', renewed: 'renewed', cleared: 'cleared' } as const;

export type RenewalStanding = (typeof renewalStandings)[keyof typeof renewalStandings];

type Standing = Pick<RenewalEntry, 'id' | 'expiresOn' | 'renewsId' | 'isCleared'>;

export function isRenewed(entry: Standing, entries: Standing[]): boolean {
	return entries.some((candidate) => candidate.renewsId === entry.id);
}

/** Where a row stands today: cleared, renewed by a later row, expired, expiring within the warning days, or current. */
export function standingOf(entry: Standing, entries: Standing[], today: string): RenewalStanding {
	if (entry.isCleared) return renewalStandings.cleared;
	if (isRenewed(entry, entries)) return renewalStandings.renewed;
	if (entry.expiresOn < today) return renewalStandings.expired;
	if (entry.expiresOn <= addDays(today, renewalWarningDays)) return renewalStandings.expiring;
	return renewalStandings.current;
}

const outOfDate: RenewalStanding[] = [renewalStandings.renewed, renewalStandings.expired];

/** Whether a row standing so is to be cleared: renewed by a later row, or expired with no renewal. */
export function isOutOfDate(standing: RenewalStanding): boolean {
	return outOfDate.includes(standing);
}

/** The rows to clear in one pass: each renewed by a later row, or expired with no renewal, and not cleared yet. */
export function outOfDateEntries<Entry extends Standing>(entries: Entry[], today: string): Entry[] {
	return entries.filter((entry) => isOutOfDate(standingOf(entry, entries, today)));
}

/** The rows that warn their owner: expiring soon or already expired, neither renewed nor cleared. */
export function entriesDueSoon<Entry extends Standing>(entries: Entry[], today: string): Entry[] {
	const dueSoon: RenewalStanding[] = [renewalStandings.expiring, renewalStandings.expired];
	return entries.filter((entry) => dueSoon.includes(standingOf(entry, entries, today)));
}
