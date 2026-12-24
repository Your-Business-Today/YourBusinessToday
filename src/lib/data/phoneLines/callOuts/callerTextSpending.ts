import { momentOnUkClock, ukClockAt } from '$lib/data/ukClock';

/** What is spent on texts to callers: Jeremy's limit for a month (23 Dec 2026), and Twilio's UK price for one text with VAT. */
export const callerTextSpending = { mostPenceInAMonth: 1000, pencePerText: 5.3 } as const;

const plainText = { alone: 160, joined: 153 } as const;
const unicodeText = { alone: 70, joined: 67 } as const;
const plainCharacters = /^[A-Za-z0-9 \r\n@£$¥èéùìòÇØøÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ!"#¤%&'()*+,\-./:;<=>?¡ÄÖÑÜ§¿äöñüà^{}\\[\]~|€]*$/;
const charactersCountedTwice = /[\^{}\\[\]~|€]/g;

/** How many texts a message is charged as: one up to 160 plain characters, or 70 when it holds any other character, and fewer in each once it is split. */
export function textPartsIn(body: string): number {
	const isPlain = plainCharacters.test(body);
	const size = isPlain ? plainText : unicodeText;
	const countedTwice = isPlain ? (body.match(charactersCountedTwice) ?? []) : [];
	const length = body.length + countedTwice.length;
	return length <= size.alone ? 1 : Math.ceil(length / size.joined);
}

/** Whether the month's spending has room for a message, given the texts already charged this month. */
export function isWithinMonthlySpending(textsThisMonth: number, body: string): boolean {
	const pence = (textsThisMonth + textPartsIn(body)) * callerTextSpending.pencePerText;
	return pence <= callerTextSpending.mostPenceInAMonth;
}

/** The first moment of the month on a UK clock. */
export function monthStartedAt(now: Date): Date {
	const { date } = ukClockAt(now);
	const firstDay = `${date.slice(0, -2)}01`;
	return momentOnUkClock({ date: firstDay, time: '00:00' }) ?? now;
}
