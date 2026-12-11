import type { SupabaseClient } from '@supabase/supabase-js';
import { invoiceSettingDefaults } from '$lib/data/books/booksSettings';
import { buildCashflowWeeks, type CashflowWeeks } from '$lib/data/books/cashflow/weeks/cashflowWeeks';
import { forecastWeeksFrom, lastDayOfWeeks } from '$lib/data/books/cashflow/weeks/forecastWeeks';
import { weekEntriesOfItems, weekEntriesOfLoans, weekEntriesOfSchedules } from '$lib/data/books/cashflow/weeks/weekEntriesOfSources';
import type { WeekEntry } from '$lib/data/books/cashflow/weeks/weekEntry';
import { validateRecordId } from '$lib/data/isUuid';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { findBooksSettings } from '$lib/server/books/booksSettings';
import { cashAtBankOn } from '$lib/server/books/cashAtBank';
import { findSchedulesToForecast } from '$lib/server/books/cashflowForecastReading';
import { findCashflowItemCostCentres } from '$lib/server/books/cashflowItemCostCentres';
import { findCashflowItems } from '$lib/server/books/cashflowItems';
import { findLoanBudgets } from '$lib/server/books/loanBudgets';
import { findItemPlacings } from './itemPlacings';

/** The cost centre the grid is filtered to, by id, or none for the whole company; a refusal when it is not an id. */
export function costCentreAsked(candidate: unknown): string | null {
	const id = String(candidate ?? '');
	if (id === '') return null;
	refuseWhen(validateRecordId('costCentreId', id));
	return id;
}

async function entriesOf(supabase: SupabaseClient, organisationId: string, weeks: string[]): Promise<WeekEntry[]> {
	const span = { firstDay: weeks[0], lastDay: lastDayOfWeeks(weeks) };
	const [items, placings, costCentres, schedules, settings, loanBudgets] = await Promise.all([
		findCashflowItems(supabase, organisationId),
		findItemPlacings(supabase, organisationId),
		findCashflowItemCostCentres(supabase, organisationId),
		findSchedulesToForecast(supabase, organisationId),
		findBooksSettings(supabase, organisationId),
		findLoanBudgets(supabase, organisationId)
	]);
	const paymentTermsDays = settings?.paymentTermsDays ?? invoiceSettingDefaults.paymentTermsDays;
	const fromItems = weekEntriesOfItems({ items, placings, costCentres }, span);
	return [...fromItems, ...weekEntriesOfSchedules(schedules, span, paymentTermsDays), ...weekEntriesOfLoans(loanBudgets, span)];
}

/** Thirteen weeks from the week of the day given, for the whole company from the cash at bank, or for one cost centre's money alone. */
export async function readCashflowWeeks(supabase: SupabaseClient, organisationId: string, asked: { asAt: string; costCentreId: string | null }): Promise<CashflowWeeks> {
	const weeks = forecastWeeksFrom(asked.asAt);
	const { costCentreId } = asked;
	const entries = await entriesOf(supabase, organisationId, weeks);
	const centresOwn = entries.filter((entry) => entry.costCentreId === costCentreId);
	const isOneCentre = costCentreId !== null;
	if (isOneCentre) return buildCashflowWeeks(null, weeks, centresOwn);
	const cashAtBank = await cashAtBankOn(supabase, organisationId, asked.asAt);
	return buildCashflowWeeks(cashAtBank, weeks, entries);
}
