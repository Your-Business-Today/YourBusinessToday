import { companyDetails } from '$lib/data/companyDetails';
import { drawSignedCopy } from './drawSignedCopy';
import { findSigningRequest } from './readDocumentSigning';
import { fingerprintOf, readVersionContent } from './versionBytes';
import { keepSignedVersion, signedVersionFilename } from './keepSignedVersion';
import { renderSignedCopyEmail, signedCopySubject } from '$lib/server/email/signingNoticeEmails';
import { sendTransactionalEmail, type EmailAttachment } from '$lib/server/email/sendTransactionalEmail';
import { signingRequestTable } from './signingRecords';
import type { AnsweredRequest } from './signingFollowUp';
import type { DocumentVersion } from '$lib/projectDocuments/documentVersion';
import type { KeptDocument } from '$lib/projectDocuments/projectDocument';
import type { SigningCertificate } from '$lib/projectDocuments/signing/signingCertificate';
import type { SigningSender } from './sendSigningLink';
import type { SupabaseClient } from '@supabase/supabase-js';

/** A finished request, with the document and version it signed and who sent it. */
export type FinishedSigning = AnsweredRequest & { document: KeptDocument; version: DocumentVersion; sender: SigningSender };

/** Marks the request finished, once: false when another signature's follow-up already did. */
async function claimCompletion(supabase: SupabaseClient, requestId: string): Promise<boolean> {
	const finished = { completed_at: new Date().toISOString() };
	const { data, error } = await supabase.from(signingRequestTable).update(finished).eq('id', requestId).is('completed_at', null).select('id');
	if (error !== null) throw error;
	return data.length > 0;
}

async function recordSignedVersion(supabase: SupabaseClient, requestId: string, versionNumber: number): Promise<void> {
	const { error } = await supabase.from(signingRequestTable).update({ signed_version_number: versionNumber }).eq('id', requestId);
	if (error !== null) throw error;
}

function certificateOf(finished: FinishedSigning, versionFingerprint: string, completedAt: string): SigningCertificate {
	const { request, ownerName, documentTitle, sender } = finished;
	const { versionNumber, sentAt, signers } = request;
	return { documentTitle, ownerName, versionNumber, versionFingerprint, senderName: sender.senderName, sentAt, completedAt, signers };
}

async function sendSignedCopy(finished: FinishedSigning, attachment: EmailAttachment): Promise<void> {
	const { request, ownerName, documentTitle, sender } = finished;
	const recipients = [...request.signers.map(({ name, email }) => ({ name, email })), { name: sender.senderName, email: sender.senderEmail }];
	const subject = signedCopySubject({ ownerName, documentTitle });
	for (const recipient of recipients) {
		const html = renderSignedCopyEmail({ ownerName, documentTitle, recipientName: recipient.name });
		await sendTransactionalEmail({ to: recipient.email, subject, html, attachments: [attachment], replyTo: companyDetails.consultingEmail });
	}
}

/**
 * Once the last signer has signed: draws the signed copy with its closing certificate, keeps it as the document's next
 * version, records which version that is, and emails it to every signer and to the sender.
 */
export async function completeSigning(finished: FinishedSigning): Promise<void> {
	const { supabase, request, document, version } = finished;
	const isClaimed = await claimCompletion(supabase, request.id);
	if (!isClaimed) return;
	const completed = (await findSigningRequest(supabase, request.id)) ?? request;
	const content = await readVersionContent(supabase, version);
	const completedAt = completed.completedAt ?? new Date().toISOString();
	const certificate = certificateOf({ ...finished, request: completed }, fingerprintOf(content.bytes), completedAt);
	const bytes = await drawSignedCopy(content, certificate);
	const keptVersion = await keepSignedVersion(supabase, { document, signedVersionNumber: request.versionNumber, sentBy: request.sentBy, bytes });
	await recordSignedVersion(supabase, request.id, keptVersion);
	const filename = signedVersionFilename(document.title, request.versionNumber);
	await sendSignedCopy({ ...finished, request: completed }, { filename, content: Buffer.from(bytes).toString('base64') });
}
