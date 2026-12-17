const receivedEvent = 'email.received';
const longestEmailId = 200;

/**
 * The id of the received email a webhook call is about, or null for any other event or a body not shaped as Resend
 * sends it, checked before anything is read or kept.
 */
export function receivedEmailIdOf(body: string): string | null {
	let notice: unknown;
	try {
		notice = JSON.parse(body);
	} catch {
		return null;
	}
	const { type, data } = (notice ?? {}) as {
		type?: unknown;
		data?: { email_id?: unknown };
	};
	if (type !== receivedEvent) return null;
	const emailId = data?.email_id;
	if (typeof emailId !== 'string' || emailId === '' || emailId.length > longestEmailId) return null;
	return emailId;
}
