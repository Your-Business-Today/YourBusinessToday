import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { CashflowWeek } from '$lib/data/books/cashflow/weeks/cashflowWeeks';
import type { WeekEntryRow } from '$lib/data/books/cashflow/weeks/weekEntry';
import { booksCashflowPathOf, costCentreIn, entryRecordPathOf, isLeavingOutProposedIn } from '$lib/data/books/page/cashflowWeekPaths';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { cashflowWeekOf } from './cashflowWeekOf';

const httpNotFound = 404;

/** One week as its page shows it: the figures, every sum with its record's page, whether proposed money counts, and the way back. */
export type CashflowWeekOnPage = { week: CashflowWeek; rows: WeekEntryRow[]; costCentreName: string | null; isCountingProposed: boolean; cashflowHref: string };

/** The week in the address for the cost centre and counting the address asks, or not found when it is not one of the thirteen weeks. */
export async function readCashflowWeekOnPage(supabase: SupabaseClient, organisationId: string, asked: { asAt: string; weekOf: string; searchParams: URLSearchParams }): Promise<CashflowWeekOnPage> {
	const { asAt, weekOf, searchParams } = asked;
	const reading = { asAt, weekOf, costCentreId: costCentreIn(searchParams), isLeavingOutProposed: isLeavingOutProposedIn(searchParams) };
	const detail = await cashflowWeekOf(supabase, organisationId, reading).catch((failure: unknown) => {
		if (failure instanceof BooksRefusal) error(httpNotFound, 'That week is not one of the thirteen the grid shows.');
		throw failure;
	});
	const rows = detail.entries.map((entry) => ({ ...entry, recordHref: entryRecordPathOf(organisationId, entry.record) }));
	const { week, costCentreName, isCountingProposed } = detail;
	return { week, rows, costCentreName, isCountingProposed, cashflowHref: `${booksCashflowPathOf(organisationId)}?${searchParams.toString()}` };
}
