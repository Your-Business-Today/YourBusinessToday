import { momentOnUkClock, ukToday } from '$lib/data/ukClock';

/**
 * How many emails one company sends from its own address in a UK day, stated once and read by the gate, the Mailboxes
 * page and the connector: one company's runaway run cannot spend the sending every other company's address relies on.
 */
export const companySendingLimits = { emailsPerUkDay: 200 } as const;

/** What leaves from a company's own address, as each kept sending names it; migration 0509 holds the same list. */
export const companySendingKinds = { invoice: 'invoice', chaser: 'chaser', signingRequest: 'signing_request' } as const;

export type CompanySendingKind = (typeof companySendingKinds)[keyof typeof companySendingKinds];

/** Where a company's own address stands today: the address, how many emails left from it and how many may. */
export type CompanySendingToday = { address: string; sentToday: number; limit: number };

const ukMidnight = '00:00';

/** The moment today began on a UK clock, from which a company's sending today is counted. */
export function startOfUkToday(): Date {
	const midnight = momentOnUkClock({ date: ukToday(), time: ukMidnight });
	return midnight ?? new Date(`${ukToday()}T${ukMidnight}:00Z`);
}

export function hasReachedTheDailyLimit(today: CompanySendingToday): boolean {
	return today.sentToday >= today.limit;
}

/** Why nothing was sent: the address has sent all it may today, and when it may again. */
export function dailyLimitRefusal(today: CompanySendingToday): string {
	return (
		`${today.address} has sent ${today.sentToday} emails today, and a company sends at most ${today.limit} a day from its own address. ` +
		'Nothing was sent; it can send again from midnight UK time.'
	);
}
