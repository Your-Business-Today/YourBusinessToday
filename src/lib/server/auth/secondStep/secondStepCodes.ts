import { createHash, randomInt, timingSafeEqual } from 'node:crypto';
import { secondStepCodeRules } from '$lib/data/secondStep/secondStepRules';

const millisecondsInAMinute = 60_000;
const millisecondsInASecond = 1_000;
const codeCeiling = 10 ** secondStepCodeRules.digits;

/** A fresh code, with leading zeros kept, so every one of the million is as likely. */
export function freshSecondStepCode(): string {
	return String(randomInt(codeCeiling)).padStart(secondStepCodeRules.digits, '0');
}

/** A code is kept only as its hash, salted by the session it was sent for, so a copy of the table opens nothing. */
export function hashOfSecondStepCode(sessionId: string, code: string): string {
	return createHash('sha256').update(`${sessionId}:${code}`).digest('hex');
}

export function isSameHash(left: string, right: string): boolean {
	const leftBytes = Buffer.from(left, 'hex');
	const rightBytes = Buffer.from(right, 'hex');
	return leftBytes.length === rightBytes.length && timingSafeEqual(leftBytes, rightBytes);
}

export function expiryOfCodeSentAt(sentAt: Date): Date {
	return new Date(sentAt.getTime() + secondStepCodeRules.minutesToUse * millisecondsInAMinute);
}

/** Whether a code sent at this time is too recent for another to be emailed. */
export function isTooSoonAfter(sentAt: string, now: Date): boolean {
	const waited = now.getTime() - new Date(sentAt).getTime();
	return waited < secondStepCodeRules.secondsBetweenEmails * millisecondsInASecond;
}
