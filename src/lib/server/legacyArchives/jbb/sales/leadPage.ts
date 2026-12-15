import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedEstimateOf, estimatesNewestFirst } from '$lib/legacyArchives/jbb/sales/archivedEstimate';
import { archivedProposalOf, proposalsNewestFirst } from '$lib/legacyArchives/jbb/sales/archivedProposal';
import { leadActivityOf, timelineInOrder } from '$lib/legacyArchives/jbb/sales/leadTimeline';
import { leadFactsOf } from '$lib/legacyArchives/jbb/sales/salesFacts';
import { archiveHref } from '$lib/legacyArchives/jbb/jbbArchiveSite';
import { readArchivedLeads, readRowsOfLead, SalesTables } from './salesTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchLead = 'The export kept no lead at this address.';

/** One lead with its details, notes, estimates, proposals and timeline, as the portal's lead page showed them. */
export async function loadLead(supabase: SupabaseClient, archive: LegacyArchive | null, leadId: string) {
	if (archive === null) error(notFound, noSuchLead);
	const read = (tableName: string) => readRowsOfLead(supabase, archive.id, tableName, leadId);
	const [{ leads }, estimateRows, proposalRows, activityRows] = await Promise.all([
		readArchivedLeads(supabase, archive.id),
		read(SalesTables.estimates),
		read(SalesTables.proposals),
		read(SalesTables.activities)
	]);
	const lead = leads.find((kept) => kept.leadId === leadId);
	if (lead === undefined) error(notFound, noSuchLead);
	return {
		lead,
		facts: leadFactsOf(lead),
		projectHref: lead.projectId === '' ? '' : archiveHref(`/projects/${lead.projectId}`),
		estimates: estimatesNewestFirst(estimateRows.map(archivedEstimateOf)),
		proposals: proposalsNewestFirst(proposalRows.map(archivedProposalOf)),
		timeline: timelineInOrder(activityRows.map(leadActivityOf))
	};
}

/** A lead's page as it reads it. */
export type LeadPage = Awaited<ReturnType<typeof loadLead>>;
