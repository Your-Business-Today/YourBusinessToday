import type { SupabaseClient } from '@supabase/supabase-js';
import { emailDeliveries, type EmailDelivery } from '$lib/data/emailDelivery';
import { consultingMailbox } from '$lib/data/emailToSendRules';
import { isReadyToSend, serviceEndConfirmationStates as states, type ServiceEndConfirmation } from '$lib/data/serviceEnding/serviceEndConfirmation';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { readServiceEndConfirmation } from './serviceEndConfirmations';
import { renderServiceEndEmail } from './serviceEndEmailHtml';
import { serviceEndTables } from './serviceEndConfirmationRecord';

/** What sending answers: the email went, or the sentence saying why it did not. */
export type ServiceEndSending = { isSent: true; confirmation: ServiceEndConfirmation } | { isSent: false; reason: string };

const undelivered: Record<Exclude<EmailDelivery, 'sent'>, string> = {
	skipped: 'Nothing was sent: email is not set up on this site, so the confirmation stays drafted.',
	failed: 'The email could not be sent, so the confirmation stays drafted. Try again later.'
};

/**
 * Sends one drafted confirmation to the client contact it names, with a copy to the consulting inbox, and keeps it as
 * sent. It is marked sent before the email goes, so two presses never send it twice, and put back when the email fails.
 */
export async function sendServiceEndConfirmation(service: SupabaseClient, confirmationId: string, sentBy: string | null): Promise<ServiceEndSending> {
	const confirmation = await readServiceEndConfirmation(service, confirmationId);
	if (confirmation === null) return { isSent: false, reason: `No end-of-service confirmation ${confirmationId} is on file.` };
	if (!isReadyToSend(confirmation)) return { isSent: false, reason: notReadyReason(confirmation) };
	const isClaimed = await moveState(service, confirmation.id, { from: states.drafted, to: states.sent, sentBy });
	if (!isClaimed) return { isSent: false, reason: 'It has already been sent.' };
	const delivery = await deliver(confirmation);
	if (delivery === emailDeliveries.sent) return { isSent: true, confirmation };
	await moveState(service, confirmation.id, { from: states.sent, to: states.drafted, sentBy: null });
	return { isSent: false, reason: undelivered[delivery] };
}

function deliver(confirmation: ServiceEndConfirmation): Promise<EmailDelivery> {
	const recipient = confirmation.recipient as NonNullable<ServiceEndConfirmation['recipient']>;
	const email = confirmation.email as NonNullable<ServiceEndConfirmation['email']>;
	const html = renderServiceEndEmail(email);
	return sendTransactionalEmail({ to: recipient.email, subject: email.subject, html, bcc: consultingMailbox, replyTo: consultingMailbox });
}

function notReadyReason(confirmation: ServiceEndConfirmation): string {
	if (confirmation.state === states.sent) return 'It has already been sent.';
	if (confirmation.state === states.withdrawn) return 'It was withdrawn when the end date changed; the confirmation for the new date is the one to send.';
	if (confirmation.state === states.held) return `It is held: ${confirmation.heldReason}`;
	return 'It has no recipient or words yet, so there is nothing to send.';
}

type StateMove = { from: string; to: string; sentBy: string | null };

async function moveState(service: SupabaseClient, confirmationId: string, move: StateMove): Promise<boolean> {
	const isSending = move.to === states.sent;
	const sentAt = isSending ? new Date().toISOString() : null;
	const { data, error } = await service
		.from(serviceEndTables.confirmations)
		.update({ state: move.to, sent_at: sentAt, sent_by: move.sentBy })
		.eq('id', confirmationId)
		.eq('state', move.from)
		.select('id');
	if (error !== null) throw error;
	return (data ?? []).length > 0;
}
