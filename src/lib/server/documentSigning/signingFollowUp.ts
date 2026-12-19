import { emailDeliveries } from '$lib/data/emailDelivery';
import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { renderSignerAnswerEmail, signerAnswerSubject } from '$lib/server/email/signingNoticeEmails';
import { sendSigningLink, type SigningSender } from './sendSigningLink';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { signersAtTheirTurn } from '$lib/projectDocuments/signing/signingStanding';
import { ukToday } from './signingCommands';
import type { DocumentSigner, DocumentSigningRequest } from '$lib/projectDocuments/signing/documentSigning';
import type { DocumentOwner } from '$lib/projectDocuments/documentOwner';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The request a signer has just answered, with the names its emails use and whose document it is. */
export type AnsweredRequest = { supabase: SupabaseClient; request: DocumentSigningRequest; ownerName: string; documentTitle: string; documentOwner: DocumentOwner };

/** Who sent the request, as its emails name them; the company stands in when that person's account is gone. */
export async function senderOfRequest({ supabase, request, ownerName, documentTitle, documentOwner }: AnsweredRequest): Promise<SigningSender | null> {
	const accounts = request.sentBy === null ? [] : await getAccountsById(supabase, [request.sentBy]);
	const [account] = accounts;
	if (account === undefined) return null;
	return { senderName: account.name, senderEmail: account.email, ownerName, documentTitle, documentOwner };
}

/** Tells the sender a signer has signed or declined. */
export async function tellSenderOfAnswer(answered: AnsweredRequest, sender: SigningSender, signer: DocumentSigner): Promise<void> {
	const { ownerName, documentTitle, request } = answered;
	const { evidence, name, declineReason } = signer;
	const signingFor = evidence === null ? null : evidence.signingFor;
	const notice = { ownerName, documentTitle, signerName: name, signingFor, declineReason };
	const html = renderSignerAnswerEmail(notice);
	const delivery = await sendTransactionalEmail({ to: sender.senderEmail, subject: signerAnswerSubject(notice), html });
	if (delivery === emailDeliveries.failed) console.error('Signing notice to the sender did not go', { requestId: request.id });
}

/** Sends a link to each signer whose turn has just come, in order, who has not yet been sent one. */
export async function sendLinksNowDue(answered: AnsweredRequest, sender: SigningSender): Promise<void> {
	const { supabase, request } = answered;
	const newlyDue = signersAtTheirTurn(request, ukToday()).filter((signer) => signer.invitedAt === null);
	for (const signer of newlyDue) await sendSigningLink(supabase, request, signer, sender);
}
