import { findDocumentVersion, readVersionMarkdown } from '$lib/server/projectDocuments/findDocumentVersions';
import { findKeptDocumentById } from '$lib/server/projectDocuments/findProjectDocuments';
import { findSigningRequest } from './readDocumentSigning';
import { hashSecret } from '$lib/server/oauth/oauthTokens';
import { renderDocumentHtml } from '$lib/server/projectDocuments/renderDocumentHtml';
import { signDocumentViewLink } from '$lib/server/projectDocuments/signDocumentViewLink';
import { signerTable } from './signingRecords';
import type { DocumentOwner } from '$lib/projectDocuments/documentOwner';
import type { DocumentVersion } from '$lib/projectDocuments/documentVersion';
import type { SigningLinkReading } from '$lib/projectDocuments/signing/signingLinkReading';
import type { SupabaseClient } from '@supabase/supabase-js';

const ownerTables: Record<DocumentOwner['kind'], string> = { project: 'projects', organisation: 'organisations' };

export async function ownerNameOf(supabase: SupabaseClient, owner: DocumentOwner): Promise<string> {
	const { data, error } = await supabase.from(ownerTables[owner.kind]).select('name').eq('id', owner.id).single();
	if (error !== null) throw error;
	return data.name as string;
}

async function signerIdForLink(supabase: SupabaseClient, token: string): Promise<{ id: string; requestId: string } | null> {
	const { data, error } = await supabase.from(signerTable).select('id, request_id').eq('link_token_hash', hashSecret(token)).maybeSingle();
	if (error !== null) throw error;
	if (data === null) return null;
	return { id: data.id as string, requestId: data.request_id as string };
}

async function versionShown(supabase: SupabaseClient, version: DocumentVersion) {
	const { storagePath } = version;
	if (storagePath === null) {
		const markdown = await readVersionMarkdown(supabase, version);
		return { documentHtml: renderDocumentHtml(markdown), viewUrl: null };
	}
	return { documentHtml: null, viewUrl: await signDocumentViewLink(supabase, storagePath) };
}

/** What a signer's link shows: the request, its signer, and the version they were asked to sign; null when no signer holds that link now. */
export async function readSigningLink(supabase: SupabaseClient, token: string): Promise<SigningLinkReading | null> {
	const found = await signerIdForLink(supabase, token);
	if (found === null) return null;
	const request = await findSigningRequest(supabase, found.requestId);
	const document = request === null ? null : await findKeptDocumentById(supabase, request.documentId);
	if (request === null || document === null) return null;
	const version = await findDocumentVersion(supabase, document.id, request.versionNumber);
	if (version === null) return null;
	const signer = request.signers.find(({ id }) => id === found.id);
	if (signer === undefined) return null;
	const ownerName = await ownerNameOf(supabase, document.owner);
	return { request, signer, ownerName, documentTitle: document.title, mimeType: version.mimeType, ...(await versionShown(supabase, version)) };
}

/** Records the first time the signer opened their link. */
export async function recordSignerOpened(supabase: SupabaseClient, signerId: string): Promise<void> {
	const { error } = await supabase.from(signerTable).update({ opened_at: new Date().toISOString() }).eq('id', signerId).is('opened_at', null);
	if (error !== null) throw error;
}
