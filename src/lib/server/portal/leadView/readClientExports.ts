import { businessBrainFileLimits } from '$lib/data/businessBrainFileRules';
import { clientExportRefusals } from '$lib/data/clientExport/clientExportWords';
import { findOrganisationOfClient } from '$lib/server/onboarding/findOrganisationOfClient';
import { keptFileColumns, parseKeptFile, type KeptBusinessBrainFile } from '$lib/server/businessBrain/readKeptBusinessBrainFiles';
import { refusalUntilFirstTermsAccepted } from '$lib/server/leadFirstTerms/firstTermsHold';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { SupabaseClient } from '@supabase/supabase-js';

const lastFileRow = businessBrainFileLimits.mostFilesListed - 1;

/** What the export page reads: why nothing can be sent yet, or null, and the files the business's brain already keeps. */
export type ClientExports = { hold: string | null; sent: KeptBusinessBrainFile[] };

/**
 * The files kept for a client's business, latest first, and whether another can be sent. Read with the service
 * key: only call it once the caller has been let in to this client.
 */
export async function readClientExports(clientId: string): Promise<ClientExports> {
	const service = supabaseServiceClient();
	const organisationId = await findOrganisationOfClient(service, clientId);
	if (organisationId === null) return { hold: clientExportRefusals.notSetUpYet, sent: [] };
	const [termsHold, sent] = await Promise.all([refusalUntilFirstTermsAccepted(organisationId), readFilesKept(service, organisationId)]);
	const hold = termsHold === null ? null : clientExportRefusals.heldUntilFirstTerms;
	return { hold, sent };
}

async function readFilesKept(service: SupabaseClient, organisationId: string): Promise<KeptBusinessBrainFile[]> {
	const { data, error } = await service
		.from('business_brain_files')
		.select(keptFileColumns)
		.eq('organisation_id', organisationId)
		.not('recorded_at', 'is', null)
		.order('recorded_at', { ascending: false })
		.range(0, lastFileRow);
	if (error) throw error;
	return (data ?? []).map(parseKeptFile);
}
