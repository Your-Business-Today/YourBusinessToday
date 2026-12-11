import type { SupabaseClient } from '@supabase/supabase-js';
import { formatBritishDate } from '$lib/data/britishDate';
import { agedBillsOf } from '$lib/data/books/reportsSection/agedBills';
import { agedStatementOf, type PartyLinker } from '$lib/data/books/reportsSection/agedStatements';
import { inReportOrder, ReportKeys } from '$lib/data/books/reportsSection/reportKeys';
import type { AskedPeriod } from '$lib/data/books/page/booksPeriodQuery';
import { booksStatementsOf, type BooksStatement } from '$lib/data/books/page/booksStatements';
import type { EntriesLinker } from '$lib/data/books/page/statementRows';
import type { ReportPeriod } from '$lib/data/books/reports/reportPeriod';
import { readAgedDebts } from '$lib/server/books/agedDebts/readAgedDebts';
import { readBooksReports } from '$lib/server/books/booksPageReports';
import { readPayables } from '$lib/server/books/payables/payables';

/** Every report of an organisation's books over one period, in the order the Reports section lists them. */
export type ReportSheets = { period: ReportPeriod; sheets: BooksStatement[] };

/** Where a report's lines lead: an account's figure to its entries, a customer to their unpaid invoices. */
export type ReportLinkers = { linkEntries: EntriesLinker; linkCustomer: PartyLinker };

const noSupplierPage: PartyLinker = () => null;

function standingTodayCaption(today: string): string {
	return `As it stands today, ${formatBritishDate(today)}, whatever the period`;
}

/** The ledger's statements over the days asked, and who owes and is owed as they stand today; or why the days are refused. */
export async function readReportSheets(supabase: SupabaseClient, organisationId: string, asked: AskedPeriod, today: string, linkers: ReportLinkers): Promise<ReportSheets | string> {
	const [reports, agedDebts, payables] = await Promise.all([
		readBooksReports(supabase, organisationId, asked, today),
		readAgedDebts(supabase, organisationId),
		readPayables(supabase, organisationId)
	]);
	if (typeof reports === 'string') return reports;
	const caption = standingTodayCaption(today);
	const debts = agedStatementOf({ key: ReportKeys.agedDebts, title: 'Aged debts', caption, nameLabel: 'Customer' }, agedDebts, linkers.linkCustomer);
	const bills = agedStatementOf({ key: ReportKeys.agedBills, title: 'Aged bills', caption, nameLabel: 'Supplier' }, agedBillsOf(payables, today), noSupplierPage);
	const sheets = inReportOrder([...booksStatementsOf(reports, linkers.linkEntries), debts, bills]);
	return { period: reports.period, sheets };
}
