import type { SupabaseClient } from '@supabase/supabase-js';
import { keyFinancialsOf } from '$lib/server/prospectSummary/readKeyFinancials';
import { parsePickedProspectRow, pickedProspectColumns } from '$lib/server/pickedProspects/pickedProspectRecord';
import { readAccountsReadings } from '$lib/server/register/accountsReadingWriter';
import { readSummaries } from '$lib/server/prospectSummary/summaryWriter';
import type { ReadyRanking } from '$lib/data/approachRanking/readyRanking';

type Placed = { companyNumber: string; place: number; outOf: number };

/** What each firm at Ready to send is ranked on: its place, with its cash and staff from its accounts and its summary's kind and fit. */
export async function readRankedOn(supabase: SupabaseClient, placed: Placed[]): Promise<Map<string, ReadyRanking>> {
	const companyNumbers = placed.map((firm) => firm.companyNumber);
	const [picked, readings, summaries] = await Promise.all([readPickedFigures(supabase, companyNumbers), readAccountsReadings(supabase, companyNumbers), readSummaries(supabase, companyNumbers)]);
	const rankings = placed.flatMap(({ companyNumber, place, outOf }) => {
		const figures = picked.get(companyNumber);
		if (figures === undefined) return [];
		const { cash, averageEmployees } = keyFinancialsOf(figures, readings.get(companyNumber) ?? null, undefined);
		const summary = summaries.get(companyNumber) ?? null;
		const ranking: ReadyRanking = { place, outOf, cash, averageEmployees, kindOfBusiness: summary?.kindOfBusiness ?? null, fit: summary?.fit ?? null };
		return [[companyNumber, ranking] as const];
	});
	return new Map(rankings);
}

async function readPickedFigures(supabase: SupabaseClient, companyNumbers: string[]) {
	if (companyNumbers.length === 0) return new Map();
	const { data, error } = await supabase.from('picked_prospects').select(pickedProspectColumns).in('company_number', companyNumbers);
	if (error) throw error;
	return new Map(data.map(parsePickedProspectRow).map((row) => [row.companyNumber, row]));
}
