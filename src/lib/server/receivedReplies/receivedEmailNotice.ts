const receivedEvent = 'email.received';
const longestEmailId = 200;
const mostRecipients = 100;
const recipientFields = ['to', 'cc', 'bcc', 'received_for'] as const;

/** A received email as the webhook tells of it: its id, and every address it was sent to, in lower case. */
export type ReceivedEmailNotice = { emailId: string; recipients: string[] };

function recipientsOf(data: Record<string, unknown>): string[] {
	const listed = recipientFields.flatMap((field) => (Array.isArray(data[field]) ? (data[field] as unknown[]) : []));
	const addresses = listed.filter((address): address is string => typeof address === 'string').map((address) => address.trim().toLowerCase());
	return [...new Set(addresses)].slice(0, mostRecipients);
}

function parsedOrNull(body: string): unknown {
	try {
		return JSON.parse(body);
	} catch {
		return null;
	}
}

/**
 * The received email a webhook call is about, or null for any other event or a body not shaped as Resend sends it,
 * checked before anything is read or kept. The recipients come with it, so mail for another domain is never read.
 */
export function receivedEmailNoticeOf(body: string): ReceivedEmailNotice | null {
	const { type, data } = (parsedOrNull(body) ?? {}) as { type?: unknown; data?: Record<string, unknown> };
	if (type !== receivedEvent || data === undefined || data === null) return null;
	const emailId = data.email_id;
	if (typeof emailId !== 'string' || emailId === '' || emailId.length > longestEmailId) return null;
	return { emailId, recipients: recipientsOf(data) };
}
