import { businessBrainFileRecordings, recordBusinessBrainFile } from '$lib/server/businessBrain/recordBusinessBrainFile';
import { clientExportRefusals } from '$lib/data/clientExport/clientExportWords';
import { findOrganisationOfClient } from '$lib/server/onboarding/findOrganisationOfClient';
import { findSentFile } from '$lib/server/businessBrain/findBusinessBrainFiles';
import { grantBusinessBrainFileUpload, type GrantedBusinessBrainUpload } from '$lib/server/businessBrain/grantBusinessBrainFileUpload';
import { refusalUntilFirstTermsAccepted } from '$lib/server/leadFirstTerms/firstTermsHold';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { validateBusinessBrainFile } from '$lib/data/businessBrainFileRules';
import { validateRecordId } from '$lib/data/isUuid';
import type { Refusal } from '$lib/server/portal/portalFormReading';

/** The signed-in contact sending their business's export: the client they were let in to, and their own account. */
export type ExportSender = { clientId: string; accountId: string };

/** The file as the browser or a Claude describes it before it is sent. */
export type ExportDescribed = { filename: string; mimeType: string; byteCount: number };

/**
 * Where a client's export is kept: its own organisation's brain files. Refused before the business has an
 * organisation, and for a lead until the first terms in force are accepted, as every upload of a lead's own material is.
 */
export async function findExportHome(clientId: string): Promise<string | Refusal> {
	const organisationId = await findOrganisationOfClient(supabaseServiceClient(), clientId);
	if (organisationId === null) return { refusal: clientExportRefusals.notSetUpYet };
	const hold = await refusalUntilFirstTermsAccepted(organisationId);
	if (hold !== null) return { refusal: clientExportRefusals.heldUntilFirstTerms };
	return organisationId;
}

/** Opens the link the export is sent to, once the file's name, type and size fit what the brain keeps. */
export async function grantClientExportUpload(sender: ExportSender, described: ExportDescribed): Promise<GrantedBusinessBrainUpload | Refusal> {
	const file = validateBusinessBrainFile(described.filename, described.mimeType, described.byteCount);
	if (typeof file === 'string') return { refusal: file };
	const organisationId = await findExportHome(sender.clientId);
	if (typeof organisationId !== 'string') return organisationId;
	return grantBusinessBrainFileUpload(supabaseServiceClient(), { organisationId, accountId: sender.accountId }, file);
}

/** Keeps the export that arrived at a link this contact was granted; null once it is kept, else why not. */
export async function recordClientExportUpload(sender: ExportSender, fileId: string): Promise<Refusal | null> {
	const idRefusal = validateRecordId('fileId', fileId);
	if (idRefusal !== null) return { refusal: idRefusal };
	const organisationId = await findExportHome(sender.clientId);
	if (typeof organisationId !== 'string') return organisationId;
	const service = supabaseServiceClient();
	const file = await findSentFile(service, { organisationId, accountId: sender.accountId }, fileId);
	if (file === null) return { refusal: clientExportRefusals.notYourUpload };
	const recording = await recordBusinessBrainFile(service, file);
	const hasArrived = recording.status === businessBrainFileRecordings.recorded || recording.status === businessBrainFileRecordings.alreadyRecorded;
	if (!hasArrived) return { refusal: clientExportRefusals.notArrived };
	return null;
}
