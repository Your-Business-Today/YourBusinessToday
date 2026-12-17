import type { ReceivedReply } from '$lib/data/receivedReplies/receivedReply';
import type { EmailAttachment } from '$lib/server/email/sendTransactionalEmail';

const receivingEndpoint = 'https://api.resend.com/emails/receiving';
const mostAttachments = 100;
const angledAddress = /<([^>]+)>/;

type ReceivedEmailBody = {
	from: string;
	to: string[];
	subject: string | null;
	text: string | null;
	html: string | null;
	headers: Record<string, string> | null;
};
type AttachmentListing = { data: { filename: string; download_url: string }[] };

async function readFromResend<Answer>(path: string, receivingKey: string): Promise<Answer> {
	const response = await fetch(`${receivingEndpoint}/${path}`, {
		headers: { authorization: `Bearer ${receivingKey}` }
	});
	if (!response.ok) throw new Error(`Resend answered ${response.status} for a received email`);
	return (await response.json()) as Answer;
}

/** The bare address of a From line, whether it came as "Sam Hart <sam@firm.co.uk>" or as the address alone. */
export function bareAddressOf(fromLine: string): string {
	const angled = angledAddress.exec(fromLine);
	return (angled?.[1] ?? fromLine).trim().toLowerCase();
}

/** The received email as Resend kept it: the webhook carries only its id, so the words are read here. */
export async function readReceivedReply(emailId: string, receivingKey: string): Promise<ReceivedReply> {
	const email = await readFromResend<ReceivedEmailBody>(encodeURIComponent(emailId), receivingKey);
	const addressed = {
		fromEmail: bareAddressOf(email.from),
		toEmails: email.to.map(bareAddressOf)
	};
	return {
		resendEmailId: emailId,
		...addressed,
		subject: email.subject ?? '',
		textBody: email.text ?? '',
		htmlBody: email.html ?? '',
		headers: email.headers ?? {}
	};
}

async function attachmentOf(listed: { filename: string; download_url: string }): Promise<EmailAttachment> {
	const response = await fetch(listed.download_url);
	if (!response.ok) throw new Error(`An attachment of a received email answered ${response.status}`);
	const bytes = Buffer.from(await response.arrayBuffer());
	return { filename: listed.filename, content: bytes.toString('base64') };
}

/** The files the reply carried, in base64 as Resend takes them to send on. */
export async function readReceivedAttachments(emailId: string, receivingKey: string): Promise<EmailAttachment[]> {
	const listing = await readFromResend<AttachmentListing>(`${encodeURIComponent(emailId)}/attachments?limit=${mostAttachments}`, receivingKey);
	return Promise.all(listing.data.map(attachmentOf));
}
