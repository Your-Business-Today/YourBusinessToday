import { spreadsheetSafeCsv } from '$lib/data/spreadsheetSafeCsv';
import { amountTypedIn } from '../tradeReadyFormatting';
import type { StatementEntry } from './statementEntry';

export type CsvWording = { headings: string[]; monthLabel: (taxMonth: number) => string };

/** The year's statements for an accountant, oldest month first, safe to open in a spreadsheet. */
export function statementsCsv(entries: StatementEntry[], wording: CsvWording): string {
	const inMonthOrder = [...entries].sort((earlier, later) => earlier.taxMonth - later.taxMonth);
	const amount = (typed: string) => String(amountTypedIn(typed) ?? 0);
	const rows = inMonthOrder.map((entry) => [entry.contractor, wording.monthLabel(entry.taxMonth), amount(entry.gross), amount(entry.materials), amount(entry.cis)]);
	return spreadsheetSafeCsv([wording.headings, ...rows]);
}

export function statementsCsvFileName(taxYear: string): string {
	return `cis-statements-${taxYear.replace('/', '-')}.csv`;
}
