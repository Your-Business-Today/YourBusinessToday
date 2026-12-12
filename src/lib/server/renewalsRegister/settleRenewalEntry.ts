import { documentOwnerKinds } from '$lib/projectDocuments/documentOwner';
import { findKeptDocument } from '$lib/server/projectDocuments/findProjectDocuments';
import { findOrganisationMember, getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import type { RenewalEntryDraft } from '$lib/data/renewalsRegister/renewalEntry';
import type { RenewalEntryFields } from './keptRenewalEntries';
import type { SupabaseClient } from '@supabase/supabase-js';

export const ownerNotOnOrganisation = 'owner must be someone on the organisation: their name, email or account id.';
export const documentNotKept = "documentId must be one of the organisation's kept documents, as its Documents page lists them.";

/** The draft with its owner found among the organisation's people and its document among its documents, or a refusal naming which is not. */
export async function settleRenewalEntry(supabase: SupabaseClient, organisationId: string, draft: RenewalEntryDraft): Promise<RenewalEntryFields | string> {
	const members = await getMembersOfOrganisation(supabase, organisationId);
	const owner = findOrganisationMember(members, draft.owner);
	if (owner === null) return ownerNotOnOrganisation;
	const isDocumentKept = await isOrganisationDocument(supabase, organisationId, draft.documentId);
	if (!isDocumentKept) return documentNotKept;
	const { kind, title, holder, supplierName, expiresOn, documentId } = draft;
	return { kind, title, holder, supplierName, expiresOn, documentId, ownerAccountId: owner.id };
}

async function isOrganisationDocument(supabase: SupabaseClient, organisationId: string, documentId: string | null): Promise<boolean> {
	if (documentId === null) return true;
	const owner = { kind: documentOwnerKinds.organisation, id: organisationId };
	const document = await findKeptDocument(supabase, owner, documentId);
	return document !== null;
}
