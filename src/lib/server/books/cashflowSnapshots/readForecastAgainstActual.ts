import type { SupabaseClient } from '@supabase/supabase-js';
import { bankWeeksOf } from '$lib/data/books/cashflow/snapshots/bankWeeks';
import type { CashflowSnapshot } from '$lib/data/books/cashflow/snapshots/cashflowSnapshot';
import { finishedWeeksOf, weeksAgainstActual, type WeekAgainstActual } from '$lib/data/books/cashflow/snapshots/forecastAgainstActual';
import type { BankAccountSide } from '$lib/data/books/reconciliation/unlinedEntries';
import { findBankAccountSides } from '$lib/server/books/bankAccountSides';
import { findStatementAccountIfHeld } from '$lib/server/books/bankStatementAccount';
import { findCashflowSnapshots } from './snapshotRecords';

const theBooksBankAccount = undefined;

/** Every snapshot kept, and each finished week set against what the bank shows, latest first. */
export type ForecastAgainstActual = { snapshots: CashflowSnapshot[]; weeks: WeekAgainstActual[] };

async function findBankSidesThrough(supabase: SupabaseClient, organisationId: string, throughDate: string): Promise<BankAccountSide[]> {
	const account = await findStatementAccountIfHeld(supabase, organisationId, theBooksBankAccount);
	if (account === null) return [];
	return findBankAccountSides(supabase, organisationId, account.id, throughDate);
}

/** The snapshots kept and every finished week's forecast against the bank, as at the day given. */
export async function readForecastAgainstActual(supabase: SupabaseClient, organisationId: string, today: string): Promise<ForecastAgainstActual> {
	const snapshots = await findCashflowSnapshots(supabase, organisationId);
	const finished = finishedWeeksOf(snapshots, today);
	if (finished.length === 0) return { snapshots, weeks: [] };
	const sides = await findBankSidesThrough(supabase, organisationId, today);
	return { snapshots, weeks: weeksAgainstActual(snapshots, bankWeeksOf(sides, finished), today) };
}
