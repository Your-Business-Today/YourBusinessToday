import { companyDetails } from '$lib/data/companyDetails';
import { sendTransactionalEmail, type EmailAttachment, type TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import type { EmailDelivery } from '$lib/data/emailDelivery';
import type { ReceivedReply } from '$lib/data/receivedReplies/receivedReply';

const forwardedMark = 'X-YBT-Forwarded-Reply';

/**
 * The reply as it reaches consulting: its own subject and words and files, from the site's sending address, with
 * Reply-To the person who wrote it, so answering it from consulting answers them.
 */
export function forwardedReplyOf(reply: ReceivedReply, attachments: EmailAttachment[]): TransactionalEmail {
	const words = {
		subject: reply.subject,
		text: reply.textBody || undefined,
		html: reply.htmlBody || undefined
	};
	const marked = { headers: { [forwardedMark]: reply.fromEmail } };
	return {
		to: companyDetails.consultingEmail,
		...words,
		attachments,
		replyTo: reply.fromEmail,
		...marked
	};
}

/** Sends the reply on to consulting, so a person still reads every reply the site receives. */
export async function forwardToConsulting(reply: ReceivedReply, attachments: EmailAttachment[]): Promise<EmailDelivery> {
	return sendTransactionalEmail(forwardedReplyOf(reply, attachments));
}
