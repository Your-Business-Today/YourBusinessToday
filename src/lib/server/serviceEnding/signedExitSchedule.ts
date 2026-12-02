import type { SupabaseClient } from '@supabase/supabase-js';
import { contractPackTable } from '$lib/server/contractPacks/contractPackTables';
import { documentVersionTable } from '$lib/server/projectDocuments/projectDocumentFiles';

/** The client's countersigned Schedule 4 as it was signed, and the contact who signed it, or why there is none. */
export type SignedExitSchedule = { text: string; signerContactId: string | null; packSentToContactId: string | null };

export const exitScheduleSlug = 'exit-and-continuity';

const countersigned = 'countersigned';

const packWithExitSchedule =
	'id, sent_to_contact_id, contract_pack_documents (template_slug, document_id), contract_pack_signatures (document_id, version_number, contact_id)';

type PackRow = {
	sent_to_contact_id: string | null;
	contract_pack_documents: { template_slug: string; document_id: string }[];
	contract_pack_signatures: { document_id: string; version_number: number; contact_id: string | null }[];
};

export const noSignedAgreement = 'No countersigned contract with a Schedule 4 (Exit and Continuity) is on file, so the dates cannot be worked out from it.';

/** The latest countersigned pack's Schedule 4 at the version the client signed, or the sentence saying why it cannot be read. */
export async function readSignedExitSchedule(service: SupabaseClient, organisationId: string): Promise<SignedExitSchedule | string> {
	const { data, error } = await service
		.from(contractPackTable)
		.select(packWithExitSchedule)
		.eq('organisation_id', organisationId)
		.eq('stage', countersigned)
		.order('prepared_at', { ascending: false });
	if (error !== null) throw error;
	const packs = (data ?? []) as unknown as PackRow[];
	for (const pack of packs) {
		const signed = await readSignedScheduleOf(service, pack);
		if (signed !== null) return signed;
	}
	return noSignedAgreement;
}

async function readSignedScheduleOf(service: SupabaseClient, pack: PackRow): Promise<SignedExitSchedule | null> {
	const schedule = pack.contract_pack_documents.find((document) => document.template_slug === exitScheduleSlug);
	if (schedule === undefined) return null;
	const signature = pack.contract_pack_signatures.find((signed) => signed.document_id === schedule.document_id);
	if (signature === undefined) return null;
	const text = await readVersionText(service, schedule.document_id, signature.version_number);
	if (text === null) return null;
	return { text, signerContactId: signature.contact_id, packSentToContactId: pack.sent_to_contact_id };
}

async function readVersionText(service: SupabaseClient, documentId: string, versionNumber: number): Promise<string | null> {
	const { data, error } = await service
		.from(documentVersionTable)
		.select('markdown')
		.eq('document_id', documentId)
		.eq('version_number', versionNumber)
		.maybeSingle();
	if (error !== null) throw error;
	return (data?.markdown as string | null | undefined) ?? null;
}
