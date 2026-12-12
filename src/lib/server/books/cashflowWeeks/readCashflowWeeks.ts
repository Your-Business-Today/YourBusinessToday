import type { SupabaseClient } from '@supabase/supabase-js';
import { invoiceSettingDefaults } from '$lib/data/books/booksSettings';
import { buildCashflowWeeks, type CashflowWeeks } from '$lib/data/books/cashflow/weeks/cashflowWeeks';
import { forecastWeeksFrom, lastDayOfWeeks } from '$lib/data/books/cashflow/weeks/forecastWeeks';
import { weekEntriesOfBills, weekEntriesOfInvoices } from '$lib/data/books/cashflow/weeks/weekEntriesOfBooks';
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
import { findBillsToWeek, findInvoicesToWeek } from './booksToWeek';
import { findItemPlacings } from './itemPlacings';
import { readStaffPayWeekEntries } from '$lib/server/staff/payBooks/approvedPayReadings';

/** The cost centre the grid is filtered to, by id, or none for the whole company; a refusal when it is not an id. */
export function costCentreAsked(candidate: unknown): string | null {
	const id = String(candidate ?? '');
	if (id === '') return null;
	refuseWhen(validateRecordId('costCentreId', id));
	return id;
}

/** Which weeks are read, for whom: from the day given, for the whole company or one cost centre's money alone. */
export type WeeksAsked = { asAt: string; costCentreId: string | null };

async function entriesOf(supabase: SupabaseClient, organisationId: string, weeks: string[]): Promise<WeekEntry[]> {
	const span = { firstDay: weeks[0], lastDay: lastDayOfWeeks(weeks) };
	const [items, placings, costCentres, schedules, settings, loanBudgets, invoices, bills] = await Promise.all([
		findCashflowItems(supabase, organisationId),
		findItemPlacings(supabase, organisationId),
		findCashflowItemCostCentres(supabase, organisationId),
		findSchedulesToForecast(supabase, organisationId),
		findBooksSettings(supabase, organisationId),
		findLoanBudgets(supabase, organisationId),
		findInvoicesToWeek(supabase, organisationId),
		findBillsToWeek(supabase, organisationId)
	]);
	const paymentTermsDays = settings?.paymentTermsDays ?? invoiceSettingDefaults.paymentTermsDays;
	const fromItems = weekEntriesOfItems({ items, placings, costCentres }, span);
	const fromSchedules = weekEntriesOfSchedules(schedules, span, paymentTermsDays);
	const fromBooks = [...weekEntriesOfInvoices(invoices, span), ...weekEntriesOfBills(bills, span)];
	const fromStaffPay = await readStaffPayWeekEntries(supabase, organisationId, span);
	return [...fromBooks, ...fromItems, ...fromSchedules, ...weekEntriesOfLoans(loanBudgets, span), ...fromStaffPay];
}

/** Every sum the thirteen weeks from the day given expect, the whole company's or one cost centre's alone. */
export async function readWeekEntries(supabase: SupabaseClient, organisationId: string, asked: WeeksAsked): Promise<WeekEntry[]> {
	const entries = await entriesOf(supabase, organisationId, forecastWeeksFrom(asked.asAt));
	const isOneCentre = asked.costCentreId !== null;
	return isOneCentre ? entries.filter((entry) => entry.costCentreId === asked.costCentreId) : entries;
}

/** The grid and every sum it counts, so a week can be opened to the records behind it. */
export type CashflowWeeksReading = { grid: CashflowWeeks; entries: WeekEntry[] };

/** Thirteen weeks from the week of the day given, for the whole company from the cash at bank, or for one cost centre's money alone. */
export async function readCashflowWeeks(
	supabase: SupabaseClient,
	organisationId: string,
	asked: WeeksAsked & { isCountingProposed: boolean }
): Promise<CashflowWeeksReading> {
	const weeks = forecastWeeksFrom(asked.asAt);
	const { isCountingProposed } = asked;
	const entries = await readWeekEntries(supabase, organisationId, asked);
	const isOneCentre = asked.costCentreId !== null;
	const openingBalance = isOneCentre ? null : await cashAtBankOn(supabase, organisationId, asked.asAt);
	return { grid: buildCashflowWeeks({ openingBalance, isCountingProposed }, weeks, entries), entries };
}
