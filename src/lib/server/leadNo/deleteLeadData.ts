import { describeLeadNoStanding } from '$lib/data/leadNo/leadNoWords';
import { leadNoStandingKinds } from '$lib/data/leadNo/leadNoStanding';
import { keptRecordRefusal } from '$lib/server/organisations/keptRecordRefusal';
import { readLeadDataDeletion } from './leadNoRecords';
import { readLeadNo, type LeadNamed } from './readLeadNo';
import { removeLeadFiles } from './removeLeadFiles';
import { sendDeletionCertificate } from './sendDeletionCertificate';
import type { LeadDataDeletion } from '$lib/data/leadNo/leadDataDeletion';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Who pressed Delete, on which lead, on which UK day. */
export type LeadDeletionOrder = { lead: LeadNamed; deletedBy: string; today: string };

/** The deletion and its certificate on record, or the sentence saying why nothing was deleted. */
export type LeadDeletionAnswer = { deletion: LeadDataDeletion } | { refusal: string };

const databaseRefusals = { foreignKeyViolation: '23503', raised: 'P0001' } as const;

const raisedRefusals: Record<string, string> = {
	organisation_has_projects: "The lead's organisation has a project, so it is more than a lead's material: a person clears it by hand.",
	organisation_not_this_leads: "The organisation found is not this lead's, so nothing was deleted."
};

/**
 * A person's press of Delete: deletes everything the lead gave us and we built from it, its organisation and its
 * pre-onboarding answers, once its No has made that due, keeps the certificate they read and emails it to the lead.
 * Nothing calls this by itself.
 */
export async function deleteLeadData(service: SupabaseClient, order: LeadDeletionOrder): Promise<LeadDeletionAnswer> {
	const { lead, deletedBy, today } = order;
	const reading = await readLeadNo(service, lead, today);
	const { standing, organisation, certificate } = reading;
	const isDue = standing.kind === leadNoStandingKinds.due && certificate !== null;
	if (!isDue) return { refusal: `Nothing was deleted. ${describeLeadNoStanding(standing)}` };
	if (organisation !== null) await removeLeadFiles(service, organisation.id);
	const { route, decidedOn, deleteBy } = standing.leadNo;
	const { error } = await service.rpc('clear_lead_material', {
		p_client_id: lead.id,
		p_organisation_id: organisation?.id ?? null,
		p_route: route,
		p_decided_on: decidedOn,
		p_delete_by: deleteBy,
		p_certificate: certificate,
		p_deleted_by: deletedBy
	});
	if (error !== null) return { refusal: refusalOf(error) };
	const deletion = await readLeadDataDeletion(service, lead.id);
	if (deletion === null) throw new Error(`The deletion of ${lead.name} ran but left no record.`);
	const certificateSent = await sendDeletionCertificate(service, deletion);
	return { deletion: { ...deletion, certificateSent } };
}

function refusalOf(error: { code?: string; message: string; details?: string | null }): string {
	if (error.code === databaseRefusals.foreignKeyViolation) return keptRecordRefusal(error);
	const raised = error.code === databaseRefusals.raised ? raisedRefusals[error.message] : undefined;
	if (raised !== undefined) return raised;
	throw error;
}
