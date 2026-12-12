import { findSigningRequest } from './readDocumentSigning';
import { sendSigningLink, type SigningSender } from './sendSigningLink';
import { signingRequestTable, signerTable } from './signingRecords';
import { signersAtTheirTurn } from '$lib/projectDocuments/signing/signingStanding';
import { ukClockAt } from '$lib/data/ukClock';
import type { Account } from '$lib/server/accounts/accountRecord';
import type { DocumentSigner, DocumentSigningRequest, SigningAsked } from '$lib/projectDocuments/signing/documentSigning';
import type { EmailDelivery } from '$lib/data/emailDelivery';
import type { KeptDocument } from '$lib/projectDocuments/projectDocument';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Who is acting on which document, on whose behalf: what every signing command needs. */
export type SigningContext = { supabase: SupabaseClient; document: KeptDocument; ownerName: string; account: Account };

/** Each link a command tried to send, and whether its email went. */
export type LinkSending = { signer: DocumentSigner; delivery: EmailDelivery };

export function ukToday(): string {
	return ukClockAt(new Date()).date;
}

function senderOf({ account, ownerName, document }: SigningContext): SigningSender {
	return { senderName: account.name, senderEmail: account.email, ownerName, documentTitle: document.title };
}

async function insertRequest(context: SigningContext, asked: SigningAsked): Promise<string> {
	const { supabase, document, account } = context;
	const row = {
		document_id: document.id,
		version_number: document.versionNumber,
		signing_order: asked.signingOrder,
		message: asked.message,
		expires_on: asked.expiresOn,
		sent_by: account.id
	};
	const { data, error } = await supabase.from(signingRequestTable).insert(row).select('id').single();
	if (error !== null) throw error;
	return data.id as string;
}

async function insertSigners(supabase: SupabaseClient, requestId: string, asked: SigningAsked): Promise<void> {
	const rows = asked.signers.map((signer, index) => ({ request_id: requestId, position: index + 1, name: signer.name, email: signer.email }));
	const { error } = await supabase.from(signerTable).insert(rows);
	if (error !== null) throw error;
}

async function sendLinksDue(context: SigningContext, request: DocumentSigningRequest): Promise<LinkSending[]> {
	const sender = senderOf(context);
	const due = signersAtTheirTurn(request, ukToday());
	const sendings: LinkSending[] = [];
	for (const signer of due) sendings.push({ signer, delivery: await sendSigningLink(context.supabase, request, signer, sender) });
	return sendings;
}

/** Sends the version the document holds now to be signed: keeps the request and its signers, then emails a link to everyone whose turn it is. */
export async function sendDocumentForSigning(context: SigningContext, asked: SigningAsked): Promise<{ request: DocumentSigningRequest; sendings: LinkSending[] }> {
	const requestId = await insertRequest(context, asked);
	await insertSigners(context.supabase, requestId, asked);
	const request = (await findSigningRequest(context.supabase, requestId)) as DocumentSigningRequest;
	return { request, sendings: await sendLinksDue(context, request) };
}

/** Sends a signer whose turn it is a fresh link, as their invitation if the first never went, or as a reminder; null when it is not their turn. */
export async function remindSigner(context: SigningContext, request: DocumentSigningRequest, signer: DocumentSigner): Promise<EmailDelivery | null> {
	const isDue = signersAtTheirTurn(request, ukToday()).some((dueSigner) => dueSigner.id === signer.id);
	if (!isDue) return null;
	return sendSigningLink(context.supabase, request, signer, senderOf(context));
}

/** Withdraws a request still open, so every link to it says it was withdrawn and none can be signed. */
export async function withdrawSigningRequest(context: SigningContext, request: DocumentSigningRequest): Promise<void> {
	const { supabase, account } = context;
	const withdrawal = { withdrawn_at: new Date().toISOString(), withdrawn_by: account.id };
	const { error } = await supabase.from(signingRequestTable).update(withdrawal).eq('id', request.id).is('withdrawn_at', null);
	if (error !== null) throw error;
}
