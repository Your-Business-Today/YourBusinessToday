import { roundToPence } from '$lib/data/books/money';
import { amountTypedIn } from '../tradeReadyFormatting';
import { noWorkKey, type NoWorkMonths, type StatementEntry } from './statementEntry';

export type StatementGap = { contractor: string; taxMonth: number };

export type StatementTotals = { gross: number; materials: number; cis: number; statements: number; contractors: number };

export function contractorsIn(entries: StatementEntry[]): string[] {
	return [...new Set(entries.map((entry) => entry.contractor))].sort();
}

/** Months with no statement between a contractor's first and last, unless marked as no work. */
export function gapsIn(entries: StatementEntry[], noWork: NoWorkMonths): StatementGap[] {
	return contractorsIn(entries).flatMap((contractor) => {
		const months = entries.filter((entry) => entry.contractor === contractor).map((entry) => entry.taxMonth);
		const first = Math.min(...months);
		const last = Math.max(...months);
		const between = Array.from({ length: Math.max(0, last - first - 1) }, (_, offset) => first + offset + 1);
		return between.filter((month) => !months.includes(month) && noWork[noWorkKey(contractor, month)] !== true).map((taxMonth) => ({ contractor, taxMonth }));
	});
}

function sumOf(entries: StatementEntry[], read: (entry: StatementEntry) => string): number {
	return roundToPence(entries.reduce((sum, entry) => sum + (amountTypedIn(read(entry)) ?? 0), 0));
}

export function totalsOf(entries: StatementEntry[]): StatementTotals {
	return {
		gross: sumOf(entries, (entry) => entry.gross),
		materials: sumOf(entries, (entry) => entry.materials),
		cis: sumOf(entries, (entry) => entry.cis),
		statements: entries.length,
		contractors: contractorsIn(entries).length
	};
}

export function isWorthSaving(entry: StatementEntry): boolean {
	return entry.contractor.trim() !== '' && amountTypedIn(entry.gross) !== null && amountTypedIn(entry.cis) !== null;
}
