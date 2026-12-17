import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { parseLeadMaterialCounts } from '$lib/data/leadNo/leadMaterial';
import type { CertificateSent, LeadDataDeletion } from '$lib/data/leadNo/leadDataDeletion';
import type { LeadNoRoute, LeadRefusal } from '$lib/data/leadNo/leadNoRules';
import type { SupabaseClient } from '@supabase/supabase-js';

export const leadRefusalsTable = 'lead_refusals';
export const leadDataDeletionsTable = 'lead_data_deletions';

const deletionColumns = 'id, client_id, client_name, route, decided_on, delete_by, cleared, certificate, deleted_at, certificate_sent_to, certificate_sent_at';

type DeletionRow = {
	id: string;
	client_id: string;
	client_name: string;
	route: LeadNoRoute;
	decided_on: string;
	delete_by: string;
	cleared: unknown;
	certificate: string;
	deleted_at: string;
	certificate_sent_to: string | null;
	certificate_sent_at: string | null;
};

function parseDeletionRow(row: DeletionRow): LeadDataDeletion {
	const { id, client_id: clientId, client_name: clientName, route, decided_on: decidedOn, delete_by: deleteBy } = row;
	const { certificate, deleted_at: deletedAt } = row;
	const cleared = parseLeadMaterialCounts(row.cleared);
	return { id, clientId, clientName, route, decidedOn, deleteBy, cleared, certificate, deletedAt, certificateSent: certificateSentOf(row) };
}

function certificateSentOf({ certificate_sent_to: to, certificate_sent_at: at }: DeletionRow): CertificateSent | null {
	if (to === null || at === null) return null;
	return { to, at };
}

/** The No staff recorded for a lead, or null when none is, or while migration 0490 has not run. */
export async function readLeadRefusal(service: SupabaseClient, clientId: string): Promise<LeadRefusal | null> {
	const { data, error } = await service.from(leadRefusalsTable).select('told_on, how_told').eq('client_id', clientId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	if (data === null) return null;
	return { toldOn: data.told_on as string, howTold: data.how_told as string };
}

/** The record of the lead's material deleted, or null when it has not been. */
export async function readLeadDataDeletion(service: SupabaseClient, clientId: string): Promise<LeadDataDeletion | null> {
	const { data, error } = await service.from(leadDataDeletionsTable).select(deletionColumns).eq('client_id', clientId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	if (data === null) return null;
	return parseDeletionRow(data as DeletionRow);
}

/** Every lead that has told us No or has had its material deleted, by id. */
export async function listClientsWithNoRecorded(service: SupabaseClient): Promise<{ toldNo: string[]; deleted: Set<string> }> {
	const [refusals, deletions] = await Promise.all([
		service.from(leadRefusalsTable).select('client_id'),
		service.from(leadDataDeletionsTable).select('client_id')
	]);
	const isWaitingOnMigration = isSchemaNotYetMigrated(refusals.error) || isSchemaNotYetMigrated(deletions.error);
	if (isWaitingOnMigration) return { toldNo: [], deleted: new Set() };
	if (refusals.error) throw refusals.error;
	if (deletions.error) throw deletions.error;
	const idsOf = (rows: { client_id: string }[]) => rows.map((row) => row.client_id);
	return { toldNo: idsOf(refusals.data), deleted: new Set(idsOf(deletions.data)) };
}
