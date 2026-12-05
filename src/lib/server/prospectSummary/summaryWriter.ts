import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { ProspectSummary } from '$lib/data/prospectSummary/prospectSummary';
import type { SummarySeed } from './validateSummary';
import type { Trend } from '$lib/data/prospectSummary/summaryRules';

const summariesTable = 'prospect_summaries';
const summaryColumns = 'company_number, kind_of_business, decision_maker, automate_first, cash_trend, staff_trend, fit, fit_reason, recorded_at';

/** Keeps the summary on its firm, replacing the one kept there before. */
export async function saveSummary(supabase: SupabaseClient, seed: SummarySeed, recordedBy: string): Promise<void> {
	const row = {
		company_number: seed.companyNumber,
		kind_of_business: seed.kindOfBusiness,
		decision_maker: seed.decisionMaker,
		automate_first: seed.automateFirst,
		cash_trend: seed.cashTrend,
		staff_trend: seed.staffTrend,
		fit: seed.fit,
		fit_reason: seed.fitReason,
		recorded_by: recordedBy,
		recorded_at: new Date().toISOString()
	};
	const { error } = await supabase.from(summariesTable).upsert(row, { onConflict: 'company_number' });
	if (error) throw error;
}

/** The summaries kept on the firms named, by company number; a firm with none is left out. Empty until the table exists. */
export async function readSummaries(supabase: SupabaseClient, companyNumbers: string[]): Promise<Map<string, ProspectSummary>> {
	if (companyNumbers.length === 0) return new Map();
	const { data, error } = await supabase.from(summariesTable).select(summaryColumns).in('company_number', companyNumbers);
	if (isSchemaNotYetMigrated(error)) return new Map();
	if (error) throw error;
	return new Map(data.map((row) => [row.company_number as string, parseSummaryRow(row)]));
}

/** The summary kept on one firm, or null when none is. */
export async function readSummary(supabase: SupabaseClient, companyNumber: string): Promise<ProspectSummary | null> {
	const summaries = await readSummaries(supabase, [companyNumber]);
	return summaries.get(companyNumber) ?? null;
}

function parseSummaryRow(row: Record<string, unknown>): ProspectSummary {
	return {
		kindOfBusiness: row.kind_of_business as string,
		decisionMaker: row.decision_maker as string,
		automateFirst: row.automate_first as string,
		cashTrend: row.cash_trend as Trend,
		staffTrend: row.staff_trend as Trend,
		fit: Number(row.fit),
		fitReason: row.fit_reason as string,
		recordedAt: row.recorded_at as string
	};
}
