import type { SupabaseClient } from '@supabase/supabase-js';
import type { ResearchTopic } from '$lib/data/prospectResearch/researchTopics';
import { getPickedProspect } from '$lib/server/pickedProspects/pickedProspectWriter';
import { noSuchPickedFirm } from '$lib/data/pickedProspects/pickedProspectAnswer';
import { readSummary, type SummaryFields, type SummarySeed } from './validateSummary';
import { missingTopics, nameTopics } from '$lib/data/prospectResearch/prospectFinding';
import { readFindings } from '$lib/server/prospectResearch/findingWriter';
import { saveSummary } from './summaryWriter';

/**
 * The one door a firm's summary comes in by: checked against its columns, refused for a firm YBT never picked or
 * whose five findings are not all kept, since it sums them up, then kept. Answers what was kept, or the refusal.
 */
export async function keepSummary(supabase: SupabaseClient, fields: SummaryFields, recordedBy: string): Promise<SummarySeed | string> {
	const seed = readSummary(fields);
	if (typeof seed === 'string') return seed;
	const picked = await getPickedProspect(supabase, seed.companyNumber);
	if (picked === null) return noSuchPickedFirm;
	const missing = missingTopics(await readFindings(supabase, seed.companyNumber));
	const isStillResearching = missing.length > 0;
	if (isStillResearching) return stillResearching(seed.companyNumber, missing);
	await saveSummary(supabase, seed, recordedBy);
	return seed;
}

function stillResearching(companyNumber: string, missing: ResearchTopic[]): string {
	return `${companyNumber} is still being researched: ${nameTopics(missing)} not found yet. A summary sums up all five findings, so keep each with save_prospect_finding first. Nothing was kept.`;
}
