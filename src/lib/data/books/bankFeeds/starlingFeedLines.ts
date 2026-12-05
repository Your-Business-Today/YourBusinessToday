import { ukClockAt } from '$lib/data/ukClock';
import { bankLineLimits, type BankLineInput } from '../bankLineRules';

/** One transaction as Starling's feed gives it, in the fields the books read. */
export type StarlingFeedItem = {
	amount: { minorUnits: number };
	direction: string;
	transactionTime: string;
	status: string;
	source?: string;
	counterPartyName?: string;
	reference?: string;
};

/** Starling's words for a transaction that has left or reached the account, and for money coming in. */
export const StarlingWords = { settled: 'SETTLED', moneyIn: 'IN' } as const;

const penniesInAPound = 100;
const leftOut = '';
const unnamedCounterparty = 'Starling';

/** The settled transactions as statement lines, oldest first, dated on a UK clock: pending ones wait for a later night. */
export function statementLinesOf(items: StarlingFeedItem[]): BankLineInput[] {
	const settled = items.filter((item) => item.status === StarlingWords.settled);
	const oldestFirst = [...settled].sort((first, second) => first.transactionTime.localeCompare(second.transactionTime));
	return oldestFirst.map(statementLineOf);
}

/** The lines cut into statements the books take at once, each holding whole days, so the same day is never split. */
export function statementsOf(lines: BankLineInput[]): BankLineInput[][] {
	const statements: BankLineInput[][] = [];
	for (const day of daysOf(lines)) {
		const current = statements.at(-1);
		const hasRoom = current !== undefined && current.length + day.length <= bankLineLimits.mostLines;
		if (hasRoom) current.push(...day);
		if (!hasRoom) statements.push([...day]);
	}
	return statements;
}

function daysOf(lines: BankLineInput[]): BankLineInput[][] {
	const days = new Map<string, BankLineInput[]>();
	for (const line of lines) days.set(line.date, [...(days.get(line.date) ?? []), line]);
	return [...days.values()];
}

function statementLineOf(item: StarlingFeedItem): BankLineInput {
	const isMoneyIn = item.direction === StarlingWords.moneyIn;
	const { minorUnits } = item.amount;
	const pounds = minorUnits / penniesInAPound;
	const counterparty = item.counterPartyName ?? leftOut;
	return {
		date: ukClockAt(new Date(item.transactionTime)).date,
		counterparty: counterparty.trim() === leftOut ? unnamedCounterparty : counterparty,
		reference: item.reference ?? leftOut,
		kind: item.source ?? leftOut,
		amount: isMoneyIn ? pounds : -pounds,
		balanceAfter: null
	};
}
