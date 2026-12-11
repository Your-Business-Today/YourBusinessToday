import type { SupabaseClient } from '@supabase/supabase-js';
import { sittingSeatOf } from '$lib/data/boardroomDirector';
import { formatBritishDate } from '$lib/data/britishDate';
import type { FinalisedPeriodSummary } from '$lib/data/books/finalising/finalisedPeriod';
import { describePeriod, finalisingPeriodOf, type FinalisingPeriod } from '$lib/data/books/finalising/finalisingPeriod';
import { keptStatementsOf } from '$lib/data/books/finalising/keptStatements';
import { monthOfDay } from '$lib/data/books/monthKey';
import { booksStatementsOf } from '$lib/data/books/page/booksStatements';
import { getDirectorsOfOrganisation } from '$lib/server/boardroom/getDirectorsOfOrganisation';
import { findLatestClose } from '../booksClosing';
import { readBooksReports } from '../booksPageReports';
import { BooksRefusal } from '../booksRefusal';
import { closeBooksToMonth, type Closer } from '../closeBooks';
import { findFinancialYear } from '../financialYear';
import { findSamePeriod, keepFinalisedPeriod } from './finalisedPeriodRecords';

/** What a director asks to finalise: how long a period, and the month it ends with. */
export type FinaliseAsked = { periodKind: unknown; lastMonth: unknown };

const noLinks = () => '';

async function sittingDirectorName(supabase: SupabaseClient, organisationId: string, closer: Closer): Promise<string> {
	const seat = sittingSeatOf(await getDirectorsOfOrganisation(supabase, organisationId), closer.accountId);
	if (seat === null) throw new BooksRefusal('Only a sitting director of the organisation finalises a period, and you are not named as one.');
	return seat.name;
}

async function checkedPeriod(supabase: SupabaseClient, organisationId: string, asked: FinaliseAsked, today: string): Promise<FinalisingPeriod> {
	const period = finalisingPeriodOf(asked.periodKind, asked.lastMonth, await findFinancialYear(supabase, organisationId), today);
	if (typeof period === 'string') throw new BooksRefusal(period);
	const before = await findSamePeriod(supabase, organisationId, period);
	if (before === null) return period;
	const when = formatBritishDate(before.finalisedAt.slice(0, 10));
	throw new BooksRefusal(`${describePeriod(period)} was finalised by ${before.finalisedByName} on ${when}, and a finalised period never changes.`);
}

/** Closes the books to the period's last month, unless they already are; a close never moves back. */
async function closeThrough(supabase: SupabaseClient, organisationId: string, period: FinalisingPeriod, closer: Closer, today: string): Promise<void> {
	const latest = await findLatestClose(supabase, organisationId);
	const isClosedThrough = latest !== null && monthOfDay(latest.closed_to_month) >= period.lastMonth;
	if (isClosedThrough) return;
	await closeBooksToMonth(supabase, organisationId, period.lastMonth, closer, today);
}

/**
 * Finalises a month, quarter or financial year that has ended, in a sitting director's name: closes the books through
 * it, then keeps its trial balance, profit and loss and balance sheet as dated documents that never change.
 */
export async function finalisePeriod(supabase: SupabaseClient, organisationId: string, asked: FinaliseAsked, closer: Closer, today: string): Promise<FinalisedPeriodSummary> {
	const name = await sittingDirectorName(supabase, organisationId, closer);
	const period = await checkedPeriod(supabase, organisationId, asked, today);
	await closeThrough(supabase, organisationId, period, closer, today);
	const reports = await readBooksReports(supabase, organisationId, { periodStart: period.start, periodEnd: period.end }, today);
	if (typeof reports === 'string') throw new BooksRefusal(reports);
	const statements = keptStatementsOf(booksStatementsOf(reports, noLinks));
	return keepFinalisedPeriod(supabase, organisationId, { period, finaliser: { accountId: closer.accountId, name }, statements });
}
