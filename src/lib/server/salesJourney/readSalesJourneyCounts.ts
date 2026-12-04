import { countFirmsOnThePipeline } from '$lib/server/pipeline/countFirmsOnThePipeline';
import { countOf, readReadyToSendCount, readSentCount } from '$lib/server/prospecting/readProspectingCounts';
import { clientsRegister, leadsRegister } from '$lib/data/salesRegisters';
import { holdsSalesModule } from '$lib/components/frame/moduleFolders';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { ClientStage } from '$lib/data/clientLifecycle';
import type { FramePicks } from '$lib/components/frame/framePicks';
import type { SalesJourneyCounts } from '$lib/data/salesJourney';

const lostStage: ClientStage = 'lost';
const openLeadStages = leadsRegister.stages.filter((stage) => stage !== lostStage);

/** Who may see the sales journey: staff, as the side bar lists it to them alone. */
type SalesJourneyViewer = { isStaff: boolean; isAdmin: boolean };

/**
 * The counts beside the side bar's sales journey, read only where it is listed: for staff, in an organisation
 * with Sales switched on. Leads and clients are the picked organisation's register, as their pages read them.
 */
export async function readSalesJourneyCountsFor(
	supabase: SupabaseClient,
	viewer: SalesJourneyViewer,
	picks: FramePicks
): Promise<SalesJourneyCounts | null> {
	const isStaff = viewer.isStaff || viewer.isAdmin;
	const { pickedOrganisationId, moduleLinks } = picks;
	const isSalesSwitchedOn = holdsSalesModule(moduleLinks);
	if (!isStaff || pickedOrganisationId === null || !isSalesSwitchedOn) return null;
	const [pipelineFirmCount, readyToSendCount, sentCount, openLeadCount, clientCount] = await Promise.all([
		countFirmsOnThePipeline(supabase),
		readReadyToSendCount(supabase),
		readSentCount(supabase),
		countRegisterRecords(supabase, pickedOrganisationId, openLeadStages),
		countRegisterRecords(supabase, pickedOrganisationId, clientsRegister.stages)
	]);
	return { pipelineFirmCount, readyToSendCount, sentCount, openLeadCount, clientCount };
}

function countRegisterRecords(supabase: SupabaseClient, organisationId: string, stages: ClientStage[]): Promise<number> {
	const query = supabase
		.from('clients')
		.select('id', { count: 'exact', head: true })
		.eq('kept_by_organisation_id', organisationId)
		.in('lifecycle_stage', stages);
	return countOf(query);
}
