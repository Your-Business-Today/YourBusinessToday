import type { SupabaseClient } from '@supabase/supabase-js';
import type { AskedPeriod } from '$lib/data/books/page/booksPeriodQuery';
import type { BooksStatement } from '$lib/data/books/page/booksStatements';
import type { ReportPeriod } from '$lib/data/books/reports/reportPeriod';
import { isReportKey, reportKeys } from '$lib/data/books/reportsSection/reportKeys';
import { readReportSheets } from './readReportSheets';
import { reportLinkersOf } from './reportLinkers';

/** One report of the books over one period. */
export type OneReport = { period: ReportPeriod; statement: BooksStatement };

/** What a report is asked for by: which one, over which days, on which day. */
export type ReportAsked = { reportKey: string; asked: AskedPeriod; today: string };

export function unknownReportRefusal(reportKey: string): string {
	return `There is no report called "${reportKey}"; the reports are ${reportKeys.join(', ')}.`;
}

/** The report asked for, or why it cannot be given: a name the section does not list, or days refused. */
export async function readOneReport(supabase: SupabaseClient, organisationId: string, reportAsked: ReportAsked): Promise<OneReport | string> {
	const { reportKey, asked, today } = reportAsked;
	if (!isReportKey(reportKey)) return unknownReportRefusal(reportKey);
	const sheets = await readReportSheets(supabase, organisationId, asked, today, reportLinkersOf(organisationId));
	if (typeof sheets === 'string') return sheets;
	const statement = sheets.sheets.find(({ key }) => key === reportKey);
	if (statement === undefined) return unknownReportRefusal(reportKey);
	return { period: sheets.period, statement };
}
