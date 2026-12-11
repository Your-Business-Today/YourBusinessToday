import type { SupabaseClient } from '@supabase/supabase-js';
import type { FinalisedPeriod, FinalisedPeriodSummary } from '$lib/data/books/finalising/finalisedPeriod';
import { newestFirst } from '$lib/data/books/finalising/finalisedPeriod';
import type { FinalisingPeriod, PeriodKind } from '$lib/data/books/finalising/finalisingPeriod';
import type { KeptStatements } from '$lib/data/books/finalising/keptStatements';
import type { BooksStatement } from '$lib/data/books/page/booksStatements';
import { isUuid } from '$lib/data/isUuid';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const finalisedPeriodsTable = 'books_finalised_periods';

const summaryColumns = 'id, period_kind, period_start, period_end, finalised_by_name, finalised_at';
const statementColumns = 'trial_balance, profit_and_loss, balance_sheet';

type SummaryRow = { id: string; period_kind: PeriodKind; period_start: string; period_end: string; finalised_by_name: string; finalised_at: string };
type PeriodRow = SummaryRow & { trial_balance: BooksStatement; profit_and_loss: BooksStatement; balance_sheet: BooksStatement };

/** A period to keep: the days, the director, and the three statements as they stand. */
export type PeriodToKeep = { period: FinalisingPeriod; finaliser: { accountId: string; name: string }; statements: KeptStatements };

function summaryOf(row: SummaryRow): FinalisedPeriodSummary {
	const { id, period_kind, period_start, period_end, finalised_by_name, finalised_at } = row;
	return { id, kind: period_kind, start: period_start, end: period_end, finalisedByName: finalised_by_name, finalisedAt: finalised_at };
}

/** Every period the organisation has finalised, the latest first; none until the migration has run. */
export async function readFinalisedPeriods(supabase: SupabaseClient, organisationId: string): Promise<FinalisedPeriodSummary[]> {
	const { data, error } = await supabase.from(finalisedPeriodsTable).select(summaryColumns).eq('organisation_id', organisationId);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return newestFirst((data as SummaryRow[]).map(summaryOf));
}

/** One finalised period with its statements, or null when the organisation has none by that id. */
export async function readFinalisedPeriod(supabase: SupabaseClient, organisationId: string, periodId: string): Promise<FinalisedPeriod | null> {
	if (!isUuid(periodId)) return null;
	const query = supabase.from(finalisedPeriodsTable).select(`${summaryColumns}, ${statementColumns}`);
	const { data, error } = await query.eq('organisation_id', organisationId).eq('id', periodId).maybeSingle();
	if (error !== null) throw error;
	if (data === null) return null;
	const row = data as PeriodRow;
	const statements = { trialBalance: row.trial_balance, profitAndLoss: row.profit_and_loss, balanceSheet: row.balance_sheet };
	return { ...summaryOf(row), statements };
}

/** The same period finalised before, if it was. */
export async function findSamePeriod(supabase: SupabaseClient, organisationId: string, period: FinalisingPeriod): Promise<FinalisedPeriodSummary | null> {
	const periods = await readFinalisedPeriods(supabase, organisationId);
	return periods.find(({ kind, start }) => kind === period.kind && start === period.start) ?? null;
}

export async function keepFinalisedPeriod(supabase: SupabaseClient, organisationId: string, kept: PeriodToKeep): Promise<FinalisedPeriodSummary> {
	const { period, finaliser, statements } = kept;
	const row = {
		organisation_id: organisationId,
		period_kind: period.kind,
		period_start: period.start,
		period_end: period.end,
		finalised_by_account_id: finaliser.accountId,
		finalised_by_name: finaliser.name,
		trial_balance: statements.trialBalance,
		profit_and_loss: statements.profitAndLoss,
		balance_sheet: statements.balanceSheet
	};
	const { data, error } = await supabase.from(finalisedPeriodsTable).insert(row).select(summaryColumns).single();
	if (error !== null) throw error;
	return summaryOf(data as SummaryRow);
}
