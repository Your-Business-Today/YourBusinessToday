import { approachesPerDay } from './approachRules';
import { roomLeftToday, type DailyLimit } from './sendingWarmUp';

/** Today's limit in a sentence, saying why it is what it is while the sending address warms up. */
export function describeDailyLimit({ limit, warmUpWeek }: DailyLimit, sentToday: number): string {
	const sentSoFar = `${sentToday} sent so far today.`;
	if (warmUpWeek === null) return `Today's limit is ${limit}. ${sentSoFar}`;
	return `Today's limit is ${limit}: the sending address is in week ${warmUpWeek} of warming up, rising to ${approachesPerDay} a day. ${sentSoFar}`;
}

/** Why sending every email ready today would hurt, for the warning beside Send all. */
export function describeOverLimitRisk(readyCount: number, roomToday: number): string {
	const heldBack = readyCount - roomToday;
	return (
		`${readyCount} are ready, but only ${roomToday} can go today without hurting the sending address's reputation. ` +
		'A new address that mails many strangers at once is marked as spam, and from then on what it sends lands in junk, ' +
		`replies to prospects included. The other ${heldBack} stay ready for the days after.`
	);
}

/** How many more can go today, with the limit behind it, so a batch is planned before anything is sent. */
export function describeSendsLeft(sending: DailyLimit & { sentToday: number }): string {
	const left = roomLeftToday(sending.limit, sending.sentToday);
	return `Sends left today: ${left} of ${sending.limit}. ${describeDailyLimit(sending, sending.sentToday)}`;
}
