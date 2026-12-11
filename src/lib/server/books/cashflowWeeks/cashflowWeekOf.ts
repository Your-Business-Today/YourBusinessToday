import type { SupabaseClient } from '@supabase/supabase-js';
import { entriesInWeek, type CashflowWeek } from '$lib/data/books/cashflow/weeks/cashflowWeeks';
import { forecastWeeksFrom, lastDayOfWeeks } from '$lib/data/books/cashflow/weeks/forecastWeeks';
import type { WeekEntry } from '$lib/data/books/cashflow/weeks/weekEntry';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { cashflowWeeksOf, type WeeksAskedByCaller } from './cashflowWeeksOf';

/** One week opened: its figures, every sum behind them with its record, the cost centre it is filtered to and whether proposed money counts. */
export type CashflowWeekDetail = { week: CashflowWeek; entries: WeekEntry[]; costCentreName: string | null; isCountingProposed: boolean };

/** The Monday asked for, when it starts one of the thirteen weeks from the day given; a refusal naming the weeks otherwise. */
export function weekOfAsked(candidate: unknown, asAt: string): string {
	const weeks = forecastWeeksFrom(asAt);
	const weekOf = String(candidate ?? '');
	const isOneOfTheWeeks = weeks.includes(weekOf);
	refuseWhen(isOneOfTheWeeks ? null : `weekOf is the Monday of one of the thirteen weeks, ${weeks[0]} to ${weeks.at(-1)} (the last ends ${lastDayOfWeeks(weeks)}); ${JSON.stringify(candidate)} was given.`);
	return weekOf;
}

/** The week starting on the Monday asked for, with every sum landing in it and the record behind each. */
export async function cashflowWeekOf(supabase: SupabaseClient, organisationId: string, asked: WeeksAskedByCaller & { weekOf: unknown }): Promise<CashflowWeekDetail> {
	const weekOf = weekOfAsked(asked.weekOf, asked.asAt);
	const { grid, entries, costCentreName } = await cashflowWeeksOf(supabase, organisationId, asked);
	const week = grid.weeks.find((candidate) => candidate.weekOf === weekOf) as CashflowWeek;
	return { week, entries: entriesInWeek(entries, weekOf), costCentreName, isCountingProposed: grid.isCountingProposed };
}
