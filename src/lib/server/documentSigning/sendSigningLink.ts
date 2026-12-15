import { companyDetails } from '$lib/data/companyDetails';
import { emailDeliveries, type EmailDelivery } from '$lib/data/emailDelivery';
import { hashSecret, mintSecret } from '$lib/server/oauth/oauthTokens';
import { renderSigningRequestEmail, signingRequestSubject } from '$lib/server/email/signingRequestEmail';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { signerTable } from './signingRecords';
import type { DocumentSigner, DocumentSigningRequest } from '$lib/projectDocuments/signing/documentSigning';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Who asks and what for, as the email carrying a link names them. */
export type SigningSender = { senderName: string; senderEmail: string; ownerName: string; documentTitle: string };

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
	const delivery = await sendTransactionalEmail({ to: signer.email, subject: signingRequestSubject(email), html, replyTo: companyDetails.consultingEmail });
	if (delivery !== emailDeliveries.sent) return delivery;
	await recordLinkSent(supabase, signer);
	return delivery;
}
