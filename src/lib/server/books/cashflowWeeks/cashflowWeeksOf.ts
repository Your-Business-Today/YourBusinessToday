import type { SupabaseClient } from '@supabase/supabase-js';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { findCostCentres } from '$lib/server/books/costCentres';
import { costCentreAsked, readCashflowWeeks, type CashflowWeeksReading } from './readCashflowWeeks';

/** The weeks as a caller asks for them: from the day given, the cost centre by id or none, and whether proposed money is left out. */
export type WeeksAskedByCaller = { asAt: string; costCentreId: unknown; isLeavingOutProposed: unknown };

/** The weeks read, with the name of the cost centre they are filtered to. */
export type NamedCashflowWeeks = CashflowWeeksReading & { costCentreName: string | null };

/** Whether proposed money is left out of the counting, false unless asked; a refusal when it is not true or false. */
export function isLeavingOutProposedAsked(candidate: unknown): boolean {
	const isLeavingOut = candidate ?? false;
	refuseWhen(typeof isLeavingOut === 'boolean' ? null : `isLeavingOutProposed is true or false; ${JSON.stringify(candidate)} was given.`);
	return isLeavingOut as boolean;
}

async function costCentreNameOf(supabase: SupabaseClient, organisationId: string, costCentreId: string | null): Promise<string | null> {
	if (costCentreId === null) return null;
	const costCentres = await findCostCentres(supabase, organisationId);
	const centre = costCentres.find((found) => found.id === costCentreId);
	if (centre === undefined) throw new BooksRefusal(`No cost centre ${costCentreId} is in this organisation's books; list_cost_centres lists them.`);
	return centre.name;
}

/** The weeks asked for, with the name of the cost centre they are filtered to, or a refusal when the books hold no such centre. */
export async function cashflowWeeksOf(supabase: SupabaseClient, organisationId: string, asked: WeeksAskedByCaller): Promise<NamedCashflowWeeks> {
	const costCentreId = costCentreAsked(asked.costCentreId);
	const isCountingProposed = !isLeavingOutProposedAsked(asked.isLeavingOutProposed);
	const costCentreName = await costCentreNameOf(supabase, organisationId, costCentreId);
	const reading = await readCashflowWeeks(supabase, organisationId, { asAt: asked.asAt, costCentreId, isCountingProposed });
	return { ...reading, costCentreName };
}
