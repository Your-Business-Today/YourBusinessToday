import type { SupabaseClient } from '@supabase/supabase-js';
import type { CashflowWeeks } from '$lib/data/books/cashflow/weeks/cashflowWeeks';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { findCostCentres } from '$lib/server/books/costCentres';
import { costCentreAsked, readCashflowWeeks } from './readCashflowWeeks';

/** The weeks asked for, with the name of the cost centre they are filtered to, or a refusal when the books hold no such centre. */
export async function cashflowWeeksOf(
	supabase: SupabaseClient,
	organisationId: string,
	asked: { asAt: string; costCentreId: unknown }
): Promise<{ grid: CashflowWeeks; costCentreName: string | null }> {
	const costCentreId = costCentreAsked(asked.costCentreId);
	const costCentres = costCentreId === null ? [] : await findCostCentres(supabase, organisationId);
	const centre = costCentres.find((found) => found.id === costCentreId);
	if (costCentreId !== null && centre === undefined) throw new BooksRefusal(`No cost centre ${costCentreId} is in this organisation's books; list_cost_centres lists them.`);
	const grid = await readCashflowWeeks(supabase, organisationId, { asAt: asked.asAt, costCentreId });
	return { grid, costCentreName: centre === undefined ? null : centre.name };
}
