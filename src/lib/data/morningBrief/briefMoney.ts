import { sumMoney } from '$lib/data/books/money';
import { CashflowDirections, type CashflowDirection } from '$lib/data/books/cashflow/cashflowItem';
import { entriesInWeek } from '$lib/data/books/cashflow/weeks/cashflowWeeks';
import { lastDayOfWeeks, mondayOf } from '$lib/data/books/cashflow/weeks/forecastWeeks';
import type { WeekEntry } from '$lib/data/books/cashflow/weeks/weekEntry';
import type { BriefMoney, BriefMoneyLine } from './morningBrief';

const isFirm = (entry: WeekEntry) => !entry.isProposed;

function linesGoing(entries: WeekEntry[], direction: CashflowDirection): BriefMoneyLine[] {
	return entries.filter((entry) => entry.direction === direction).map(({ source, day, amount }) => ({ source, day, amount }));
}

function totalOf(lines: BriefMoneyLine[]): number {
	return sumMoney(lines.map((line) => line.amount));
}

/**
 * The money part of the brief: the cash at bank, and every firm sum the cashflow expects in the week of today, late
 * ones in it too since they are owed now. A sum only proposed is left out: nobody has agreed it yet.
 */
export function briefMoneyOf(cashAtBank: number, today: string, entries: WeekEntry[]): BriefMoney {
	const weekOf = mondayOf(today);
	const thisWeek = entriesInWeek(entries, weekOf).filter(isFirm);
	const dueIn = linesGoing(thisWeek, CashflowDirections.moneyIn);
	const dueOut = linesGoing(thisWeek, CashflowDirections.moneyOut);
	return { cashAtBank, weekOf, weekEnds: lastDayOfWeeks([weekOf]), dueIn, dueOut, totalIn: totalOf(dueIn), totalOut: totalOf(dueOut) };
}
