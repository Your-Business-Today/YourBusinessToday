import type { SupabaseClient } from '@supabase/supabase-js';
import type { ItemPlacing } from '$lib/data/books/cashflow/weeks/cashflowGroups';
import type { CashflowWeek } from '$lib/data/books/cashflow/weeks/cashflowWeeks';
import { describeWeeksStanding } from '$lib/data/books/cashflow/weeks/describeCashflowWeeks';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { findCostCentres } from '$lib/server/books/costCentres';
import { cashflowWeeksOf } from './cashflowWeeksOf';
import { findItemPlacings } from './itemPlacings';

const costCentreParameter = 'costCentre';

/** The weekly grid as the Cashflow tab shows it: the weeks, their standing, the cost centres to filter by, the one chosen and where each item is placed. */
export type CashflowWeeksOnPage = {
	weeks: CashflowWeek[];
	weeksStanding: string;
	costCentres: { id: string; name: string }[];
	chosenCostCentreId: string;
	placings: Record<string, ItemPlacing>;
};

/** The weeks for the cost centre in the address, or the whole company when none, or none that is in these books, is asked for. */
export async function readCashflowWeeksOnPage(supabase: SupabaseClient, organisationId: string, asAt: string, searchParams: URLSearchParams): Promise<CashflowWeeksOnPage> {
	const asked = searchParams.get(costCentreParameter) ?? '';
	const chosen = await cashflowWeeksOf(supabase, organisationId, { asAt, costCentreId: asked }).catch((failure: unknown) => {
		if (failure instanceof BooksRefusal) return null;
		throw failure;
	});
	const reading = chosen ?? (await cashflowWeeksOf(supabase, organisationId, { asAt, costCentreId: null }));
	const [centres, placings] = await Promise.all([findCostCentres(supabase, organisationId), findItemPlacings(supabase, organisationId)]);
	const costCentres = centres.filter((centre) => !centre.isArchived).map(({ id, name }) => ({ id, name }));
	const { grid, costCentreName } = reading;
	const chosenCostCentreId = chosen === null ? '' : asked;
	return { weeks: grid.weeks, weeksStanding: describeWeeksStanding(grid, costCentreName), costCentres, chosenCostCentreId, placings: Object.fromEntries(placings) };
}
