import { approachesPerDay } from './approachRules';
import { daysBetween } from '$lib/data/days';

const daysInAWeek = 7;

/**
 * The most approach emails a day while the sending address earns its standing with the inbox providers, week by week
 * from the first one sent. A new address that mails many strangers at once is marked as spam, and everything it sends
 * after lands in junk, replies included; so it starts small and grows to the steady approachesPerDay.
 */
export const warmUpLimitsByWeek: readonly number[] = [10, 15, 20];

/** Today's limit, and which week of warming up the address is in; no week once it is warmed up. */
export type DailyLimit = { limit: number; warmUpWeek: number | null };

/** How Send all treats today's limit: keeps to it, or sends every email ready because a person chose to. */
export const sendingLimitChoices = { safe: 'safe', overridden: 'overridden' } as const;

export type SendingLimitChoice = (typeof sendingLimitChoices)[keyof typeof sendingLimitChoices];

const everyChoice = Object.values(sendingLimitChoices) as string[];

export function isSendingLimitChoice(value: string): value is SendingLimitChoice {
	return everyChoice.includes(value);
}

/** The limit on the UK day given, counted from the UK day the first approach went; the first week's when none has gone. */
export function dailyLimitOn(today: string, firstSentOn: string | null): DailyLimit {
	const daysSending = firstSentOn === null ? 0 : Math.max(0, daysBetween(firstSentOn, today));
	const weekIndex = Math.floor(daysSending / daysInAWeek);
	const warmUpLimit = warmUpLimitsByWeek[weekIndex];
	if (warmUpLimit === undefined) return { limit: approachesPerDay, warmUpWeek: null };
	return { limit: warmUpLimit, warmUpWeek: weekIndex + 1 };
}

/** How many more can go today without going over the limit. */
export function roomLeftToday(limit: number, sentToday: number): number {
	return Math.max(0, limit - sentToday);
}
