import { emailDeliveries } from '$lib/data/emailDelivery';
import { consultingMailbox } from '$lib/data/emailToSendRules';
import { getContactsForClient } from '$lib/server/clients/getContactsForClient';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { renderDeletionCertificateEmail } from './deletionCertificateEmail';
import { leadDataDeletionsTable } from './leadNoRecords';
import type { ClientContact } from '$lib/server/clients/clientContactRecord';
import type { CertificateSent, LeadDataDeletion } from '$lib/data/leadNo/leadDataDeletion';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Emails the certificate of deletion to the lead, as its first terms promise, to its primary contact or else the first
 * with an email, copied to the consulting inbox, and keeps where it went. Null when no contact has an email or the
 * email did not go: the deletion stands either way, and the lead's page says the certificate is still to send.
 */
export async function sendDeletionCertificate(service: SupabaseClient, deletion: LeadDataDeletion): Promise<CertificateSent | null> {
	const contacts = await getContactsForClient(service, deletion.clientId);
	const recipient = contacts.find(hasEmail);
	if (recipient === undefined) return null;
	const { subject, html, text } = renderDeletionCertificateEmail(deletion.certificate);
	const delivery = await sendTransactionalEmail({ to: recipient.email, subject, html, text, bcc: consultingMailbox, replyTo: consultingMailbox });
	if (delivery !== emailDeliveries.sent) return null;
	const sent = { to: recipient.email, at: new Date().toISOString() };
	await keepCertificateSent(service, deletion.id, sent);
	return sent;
}

function hasEmail(contact: ClientContact): boolean {
	return contact.email.trim().length > 0;
}

async function keepCertificateSent(service: SupabaseClient, deletionId: string, sent: CertificateSent): Promise<void> {
	const { error } = await service
		.from(leadDataDeletionsTable)
		.update({ certificate_sent_to: sent.to, certificate_sent_at: sent.at })
		.eq('id', deletionId);
	if (isSchemaNotYetMigrated(error)) return;
	if (error) throw error;
}
