import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { FindingSeed } from './validateFinding';
import type { ProspectFinding } from '$lib/data/prospectResearch/prospectFinding';
import type { ResearchTopic } from '$lib/data/prospectResearch/researchTopics';

const findingsTable = 'prospect_research_findings';
const findingColumns = 'topic, finding, source_url, recorded_at';

/** Keeps the finding on its firm and topic, replacing what was kept there before. */
export async function saveFinding(supabase: SupabaseClient, seed: FindingSeed, recordedBy: string): Promise<void> {
	const row = {
		company_number: seed.companyNumber,
		topic: seed.topic,
		finding: seed.finding,
		source_url: seed.sourceUrl,
		recorded_by: recordedBy,
		recorded_at: new Date().toISOString()
	};
	const { error } = await supabase.from(findingsTable).upsert(row, { onConflict: 'company_number,topic' });
	if (error) throw error;
}

/** Everything found about the firm, whatever the order. */
export async function readFindings(supabase: SupabaseClient, companyNumber: string): Promise<ProspectFinding[]> {
	const { data, error } = await supabase.from(findingsTable).select(findingColumns).eq('company_number', companyNumber);
	if (error) throw error;
	return data.map(parseFindingRow);
}

/** How many findings each of the firms named has; a firm with none is left out. Empty until the table exists. */
export async function countFindings(supabase: SupabaseClient, companyNumbers: string[]): Promise<Map<string, number>> {
	if (companyNumbers.length === 0) return new Map();
	const { data, error } = await supabase.from(findingsTable).select('company_number').in('company_number', companyNumbers);
	if (isSchemaNotYetMigrated(error)) return new Map();
	if (error) throw error;
	const counts = new Map<string, number>();
	for (const row of data) counts.set(row.company_number, (counts.get(row.company_number) ?? 0) + 1);
	return counts;
}

function parseFindingRow(row: Record<string, unknown>): ProspectFinding {
	return { topic: row.topic as ResearchTopic, finding: row.finding as string, sourceUrl: row.source_url as string, recordedAt: row.recorded_at as string };
}
