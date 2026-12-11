import type { SupabaseClient } from '@supabase/supabase-js';
import type { ItemPlacing } from '$lib/data/books/cashflow/weeks/cashflowGroups';
import type { CashflowWeek } from '$lib/data/books/cashflow/weeks/cashflowWeeks';
import { describeWeeksStanding } from '$lib/data/books/cashflow/weeks/describeCashflowWeeks';
import { cashflowWeekPathOf, costCentreIn, isLeavingOutProposedIn } from '$lib/data/books/page/cashflowWeekPaths';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { findCostCentres } from '$lib/server/books/costCentres';
import { cashflowWeeksOf } from './cashflowWeeksOf';
import { findItemPlacings } from './itemPlacings';

/** The weekly grid as the Cashflow tab shows it: the weeks, each opening to its records, their standing, the cost centres to filter by, the one chosen, whether proposed money is left out, and where each item is placed. */
export type CashflowWeeksOnPage = {
	weeks: CashflowWeek[];
	weekPaths: Record<string, string>;
	weeksStanding: string;
	costCentres: { id: string; name: string }[];
	chosenCostCentreId: string;
	isLeavingOutProposed: boolean;
	placings: Record<string, ItemPlacing>;
};

const leftAsked = (failure: unknown) => {
	if (failure instanceof BooksRefusal) return null;
	throw failure;
};

/** The weeks for the cost centre in the address, or the whole company when none, or none that is in these books, is asked for. */
export async function readCashflowWeeksOnPage(supabase: SupabaseClient, organisationId: string, asAt: string, searchParams: URLSearchParams): Promise<CashflowWeeksOnPage> {
	const asked = costCentreIn(searchParams);
	const isLeavingOutProposed = isLeavingOutProposedIn(searchParams);
	const chosen = await cashflowWeeksOf(supabase, organisationId, { asAt, costCentreId: asked, isLeavingOutProposed }).catch(leftAsked);
	const reading = chosen ?? (await cashflowWeeksOf(supabase, organisationId, { asAt, costCentreId: null, isLeavingOutProposed }));
	const [centres, placings] = await Promise.all([findCostCentres(supabase, organisationId), findItemPlacings(supabase, organisationId)]);
	const costCentres = centres.filter((centre) => !centre.isArchived).map(({ id, name }) => ({ id, name }));
	const { grid, costCentreName } = reading;
	const weekPaths = Object.fromEntries(grid.weeks.map(({ weekOf }) => [weekOf, cashflowWeekPathOf(organisationId, weekOf, searchParams)]));
	const chosenCostCentreId = chosen === null ? '' : asked;
	const weeksStanding = describeWeeksStanding(grid, costCentreName);
	return { weeks: grid.weeks, weekPaths, weeksStanding, costCentres, chosenCostCentreId, isLeavingOutProposed, placings: Object.fromEntries(placings) };
}
