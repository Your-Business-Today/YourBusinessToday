import { formatBritishDate } from '$lib/data/britishDate';
import { CashflowDirections } from '$lib/data/books/cashflow/cashflowItem';

export const briefWords = {
	nothingDue: 'Nothing due in or out this week.',
	nothingWaiting: 'Nothing waits on an approver.',
	nobodyOff: 'Everyone is in today.',
	nothingUnread: 'Nothing unread.',
	moneyIn: 'In',
	moneyOut: 'Out'
} as const;

export function briefIntroduction(organisationName: string, today: string): string {
	return `What needs you at ${organisationName} on ${formatBritishDate(today)}, read from its own records.`;
}

export function weekInWords(weekOf: string, weekEnds: string): string {
	return `${formatBritishDate(weekOf)} to ${formatBritishDate(weekEnds)}`;
}

export const directionWords = { [CashflowDirections.moneyIn]: briefWords.moneyIn, [CashflowDirections.moneyOut]: briefWords.moneyOut };
