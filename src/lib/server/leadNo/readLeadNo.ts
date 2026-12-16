import { draftDeletionCertificate } from '$lib/data/leadNo/deletionCertificate';
import { parseLeadMaterialCounts, type LeadMaterialCounts } from '$lib/data/leadNo/leadMaterial';
import { leadNoStandingKinds, leadNoStandingOf, type LeadNoStanding } from '$lib/data/leadNo/leadNoStanding';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { readLeadNoFacts, readLeadOrganisation, type LeadOrganisation } from './readLeadNoFacts';
import type { ClientStage } from '$lib/data/clientLifecycle';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The company the reading is of: its id on the register, its name and its stage. */
export type LeadNamed = { id: string; name: string; stage: ClientStage };

/** Where a lead stands on not going ahead, and the certificate of deletion drafted once its deletion is due. */
export type LeadNoReading = { clientId: string; clientName: string; organisation: LeadOrganisation | null; standing: LeadNoStanding; certificate: string | null };

/** Reads a lead's standing as the service on the UK date given, drafting the certificate a person reads before Delete. */
export async function readLeadNo(service: SupabaseClient, lead: LeadNamed, today: string): Promise<LeadNoReading> {
	const organisation = await readLeadOrganisation(service, lead.id);
	const facts = await readLeadNoFacts(service, lead, organisation, today);
	const standing = leadNoStandingOf(facts, today);
	const reading = { clientId: lead.id, clientName: lead.name, organisation, standing, certificate: null };
	if (standing.kind !== leadNoStandingKinds.due) return reading;
	const counts = await countLeadMaterial(service, lead.id, organisation);
	if (counts === null) return reading;
	const certificate = draftDeletionCertificate({ clientName: lead.name, leadNo: standing.leadNo, counts, deletedOn: today });
	return { ...reading, certificate };
}

/** What the lead holds with us, counted; null while migration 0490 has not run. */
export async function countLeadMaterial(service: SupabaseClient, clientId: string, organisation: LeadOrganisation | null): Promise<LeadMaterialCounts | null> {
	const parameters = { p_client_id: clientId, p_organisation_id: organisation?.id ?? null };
	const { data, error } = await service.rpc('lead_material_counts', parameters);
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	return parseLeadMaterialCounts(data);
}
