import type { SupabaseClient } from '@supabase/supabase-js';
import { liveEstimateTotalsOf, pipelineCardOf } from '$lib/legacyArchives/jbb/sales/pipelineCards';
import { archivedEstimateOf } from '$lib/legacyArchives/jbb/sales/archivedEstimate';
import { leadActivityOf, type LeadActivity } from '$lib/legacyArchives/jbb/sales/leadTimeline';
import { salesPipelineOf } from '$lib/legacyArchives/jbb/sales/salesPipeline';
import { readArchivedLeads, SalesTables } from './salesTables';
import { readFieldsOf } from '../progress/progressTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The pipeline as the portal drew it on the day the export was taken; none before the export has arrived. */
export async function loadSalesPipeline(supabase: SupabaseClient, archive: LegacyArchive | null) {
	if (archive === null) return null;
	const [{ leads }, activityRows, estimateRows] = await Promise.all([
		readArchivedLeads(supabase, archive.id),
		readFieldsOf(supabase, archive.id, SalesTables.activities),
		readFieldsOf(supabase, archive.id, SalesTables.estimates)
	]);
	const timelines = timelinesByLead(activityRows.map(leadActivityOf));
	const liveTotals = liveEstimateTotalsOf(estimateRows.map(archivedEstimateOf));
	const cards = leads.map((lead) => pipelineCardOf(lead, timelines.get(lead.leadId) ?? [], liveTotals.get(lead.leadId) ?? null, archive.exportBuiltAt));
	return { asAt: archive.exportBuiltAt, ...salesPipelineOf(cards, archive.exportBuiltAt) };
}

/** The pipeline as its page reads it. */
export type SalesPipelinePage = Awaited<ReturnType<typeof loadSalesPipeline>>;

function timelinesByLead(activities: LeadActivity[]): Map<string, LeadActivity[]> {
	const timelines = new Map<string, LeadActivity[]>();
	for (const activity of activities) timelines.set(activity.leadId, [...(timelines.get(activity.leadId) ?? []), activity]);
	return timelines;
}
