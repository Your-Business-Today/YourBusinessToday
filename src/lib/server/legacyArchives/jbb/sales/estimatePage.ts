import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedEstimateOf } from '$lib/legacyArchives/jbb/sales/archivedEstimate';
import { breakdownOf, breakdownTotalOf } from '$lib/legacyArchives/jbb/sales/estimateBreakdown';
import { estimateFactsOf, estimateWritingOf } from '$lib/legacyArchives/jbb/sales/salesFacts';
import { leadsHref } from '$lib/legacyArchives/jbb/sales/leadRegisterViews';
import { readArchivedLeads, readRowsOfLead, SalesTables } from './salesTables';
import { readFieldsOf } from '../progress/progressTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchEstimate = 'The export kept no estimate on this lead at this address.';

/** One estimate with its priced breakdown, its details and the text its document printed. */
export async function loadEstimate(supabase: SupabaseClient, archive: LegacyArchive | null, leadId: string, estimateId: string) {
	if (archive === null) error(notFound, noSuchEstimate);
	const [{ leads }, estimateRows, lineRows] = await Promise.all([
		readArchivedLeads(supabase, archive.id),
		readRowsOfLead(supabase, archive.id, SalesTables.estimates, leadId),
		readFieldsOf(supabase, archive.id, SalesTables.estimateLines)
	]);
	const lead = leads.find((kept) => kept.leadId === leadId);
	const estimateFields = estimateRows.find((fields) => fields.EstimateId === estimateId);
	if (lead === undefined || estimateFields === undefined) error(notFound, noSuchEstimate);
	const estimate = archivedEstimateOf(estimateFields);
	const sections = breakdownOf(lineRows.filter((fields) => fields.EstimateId === estimateId));
	return {
		lead,
		leadsHref,
		estimate,
		facts: estimateFactsOf(lead, estimate),
		writing: estimateWritingOf(estimate),
		sections,
		hasBreakdown: sections.length > 0,
		breakdownTotal: breakdownTotalOf(sections)
	};
}

/** An estimate's page as it reads it. */
export type EstimatePage = Awaited<ReturnType<typeof loadEstimate>>;
