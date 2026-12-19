import { completeSigning } from './completeSigning';
import { raiseQuoteOnAcceptance } from '$lib/server/leadQuotes/billing/raiseQuoteOnAcceptance';
import { findDocumentVersion } from '$lib/server/projectDocuments/findDocumentVersions';
import { findKeptDocumentById } from '$lib/server/projectDocuments/findProjectDocuments';
import { findSigningRequest } from './readDocumentSigning';
import { ownerNameOf } from './signingLinkReading';
import { requestStandingOf, requestStandings } from '$lib/projectDocuments/signing/signingStanding';
import { sendLinksNowDue, senderOfRequest, tellSenderOfAnswer, type AnsweredRequest } from './signingFollowUp';
import { ukToday } from './signingCommands';
import type { SupabaseClient } from '@supabase/supabase-js';

async function answeredRequestOf(supabase: SupabaseClient, requestId: string) {
	const request = await findSigningRequest(supabase, requestId);
	const document = request === null ? null : await findKeptDocumentById(supabase, request.documentId);
	if (request === null || document === null) return null;
	const { owner } = document;
	const ownerName = await ownerNameOf(supabase, owner);
	const answered: AnsweredRequest = { supabase, request, ownerName, documentTitle: document.title, documentOwner: owner };
	return { answered, document };
}

/** After an answer: the sender is told, the next signers in order are sent their links, and a finished request is completed. */
export async function followUpAnswer(supabase: SupabaseClient, requestId: string, signerId: string): Promise<void> {
	const found = await answeredRequestOf(supabase, requestId);
	if (found === null) return;
	const { answered, document } = found;
	const { request } = answered;
	const sender = await senderOfRequest(answered);
	const signer = request.signers.find(({ id }) => id === signerId);
	if (sender === null || signer === undefined) return;
	await tellSenderOfAnswer(answered, sender, signer);
	const standing = requestStandingOf(request, ukToday());
	if (standing === requestStandings.open) await sendLinksNowDue(answered, sender);
	if (standing !== requestStandings.completed) return;
	const version = await findDocumentVersion(supabase, request.documentId, request.versionNumber);
	if (version !== null) await completeSigning({ ...answered, document, version, sender });
	await raiseQuoteOnAcceptance(supabase, request);
}
