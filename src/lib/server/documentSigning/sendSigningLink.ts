import { companyDetails } from '$lib/data/companyDetails';
import { emailDeliveries, type EmailDelivery } from '$lib/data/emailDelivery';
import { hashSecret, mintSecret } from '$lib/server/oauth/oauthTokens';
import { renderSigningRequestEmail, signingRequestSubject } from '$lib/server/email/signingRequestEmail';
import { sendTransactionalEmail, type TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { companySendingKinds } from '$lib/data/companyMail/companySending';
import { CompanySendingRefusal, sendFromCompanyAddress } from '$lib/server/companyMail/sending/sendFromCompanyAddress';
import { signerTable } from './signingRecords';
import { signingOrganisationOf } from './signingOrganisation';
import type { DocumentOwner } from '$lib/projectDocuments/documentOwner';
import type { DocumentSigner, DocumentSigningRequest } from '$lib/projectDocuments/signing/documentSigning';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Who asks and what for, as the email carrying a link names them, and whose document it is. */
export type SigningSender = { senderName: string; senderEmail: string; ownerName: string; documentTitle: string; documentOwner: DocumentOwner };

/** Where a signer opens their link: a page that needs no login. */
export function signingPageAddress(token: string): string {
	return `${companyDetails.websiteUrl}/sign/${token}`;
}

async function keepLinkHash(supabase: SupabaseClient, signer: DocumentSigner, token: string): Promise<void> {
	const { error } = await supabase.from(signerTable).update({ link_token_hash: hashSecret(token) }).eq('id', signer.id);
	if (error !== null) throw error;
}

/** Makes the signer a fresh link and keeps only its hash, so the link before it stops working. Answers where it opens. */
export async function mintSigningLink(supabase: SupabaseClient, signer: DocumentSigner): Promise<string> {
	const token = mintSecret('');
	await keepLinkHash(supabase, signer, token);
	return signingPageAddress(token);
}

async function recordLinkSent(supabase: SupabaseClient, signer: DocumentSigner): Promise<void> {
	const now = new Date().toISOString();
	const isReminder = signer.invitedAt !== null;
	const sending = isReminder ? { last_reminded_at: now, reminder_count: signer.reminderCount + 1 } : { invited_at: now };
	const { error } = await supabase.from(signerTable).update(sending).eq('id', signer.id);
	if (error !== null) throw error;
}

/**
 * The link's email, from the address of the company whose document it is; a company at its daily limit sends nothing,
 * and the link is sent again with a reminder.
 */
async function sendLinkEmail(supabase: SupabaseClient, documentOwner: DocumentOwner, email: TransactionalEmail): Promise<EmailDelivery> {
	const organisation = await signingOrganisationOf(supabase, documentOwner);
	if (organisation === null) return sendTransactionalEmail(email);
	const companyEmail = { organisationId: organisation.id, senderName: organisation.name, kind: companySendingKinds.signingRequest, email };
	try {
		return await sendFromCompanyAddress(supabase, companyEmail);
	} catch (failure) {
		if (failure instanceof CompanySendingRefusal) return emailDeliveries.failed;
		throw failure;
	}
}

/**
 * Sends the signer a fresh link, by email, and keeps only its hash, so the link before it stops working. The first
 * sending is their invitation; any after it is a reminder.
 */
export async function sendSigningLink(
	supabase: SupabaseClient,
	request: DocumentSigningRequest,
	signer: DocumentSigner,
	sender: SigningSender
): Promise<EmailDelivery> {
	const signingUrl = await mintSigningLink(supabase, signer);
	const email = { ...sender, signerName: signer.name, message: request.message, expiresOn: request.expiresOn, isReminder: signer.invitedAt !== null };
	const html = renderSigningRequestEmail({ ...email, signingUrl });
	const linkEmail = { to: signer.email, subject: signingRequestSubject(email), html, replyTo: companyDetails.consultingEmail };
	const delivery = await sendLinkEmail(supabase, sender.documentOwner, linkEmail);
	if (delivery !== emailDeliveries.sent) return delivery;
	await recordLinkSent(supabase, signer);
	return delivery;
}
