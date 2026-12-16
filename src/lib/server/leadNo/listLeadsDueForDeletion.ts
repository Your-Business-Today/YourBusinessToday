import { leadsRegister } from '$lib/data/salesRegisters';
import { parseClientStage } from '$lib/data/clientLifecycle';
import { leadNoStandingKinds } from '$lib/data/leadNo/leadNoStanding';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { listClientsWithNoRecorded } from './leadNoRecords';
import { readLeadNo, type LeadNamed, type LeadNoReading } from './readLeadNo';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Every lead whose deletion is due on the UK date given, the earliest due first, each with its certificate drafted.
 * A lead can only come to a No by telling us, by a quote or through its organisation, so only those are read.
 */
export async function listLeadsDueForDeletion(service: SupabaseClient, today: string): Promise<LeadNoReading[]> {
	const leads = await findUndeletedLeads(service);
	const readings = await Promise.all(leads.map((lead) => readLeadNo(service, lead, today)));
	const due = readings.filter(({ standing }) => standing.kind === leadNoStandingKinds.due);
	return due.sort((first, second) => deleteByOf(first).localeCompare(deleteByOf(second)));
}

function deleteByOf({ standing }: LeadNoReading): string {
	if (standing.kind !== leadNoStandingKinds.due) return '';
	const { leadNo } = standing;
	return leadNo.deleteBy;
}

async function findUndeletedLeads(service: SupabaseClient): Promise<LeadNamed[]> {
	const [recorded, withOrganisations, withQuotes] = await Promise.all([
		listClientsWithNoRecorded(service),
		clientIdsIn(service, 'organisations'),
		clientIdsIn(service, 'lead_quotes')
	]);
	const candidates = new Set([...recorded.toldNo, ...withOrganisations, ...withQuotes]);
	const undeleted = [...candidates].filter((clientId) => !recorded.deleted.has(clientId));
	if (undeleted.length === 0) return [];
	const { data, error } = await service.from('clients').select('id, name, lifecycle_stage').in('id', undeleted).in('lifecycle_stage', leadsRegister.stages);
	if (error) throw error;
	return data.map((row) => ({ id: row.id as string, name: row.name as string, stage: parseClientStage(row.lifecycle_stage) }));
}

async function clientIdsIn(service: SupabaseClient, table: string): Promise<string[]> {
	const { data, error } = await service.from(table).select('client_id').not('client_id', 'is', null);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return data.map((row) => row.client_id as string);
}
