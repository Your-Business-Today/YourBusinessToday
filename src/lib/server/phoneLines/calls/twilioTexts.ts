import { twilioAccountSid, twilioAuthToken } from './telephonySecrets';

const textDeadlineMilliseconds = 4000;

/** One text to send: the number it goes to and what it says. */
export type TextMessage = { to: string; body: string };

function messagesAddress(accountSid: string): string {
	return `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
}

async function sendText(address: string, authorisation: string, message: URLSearchParams): Promise<boolean> {
	const response = await fetch(address, {
		method: 'POST',
		headers: { Authorization: authorisation, 'Content-Type': 'application/x-www-form-urlencoded' },
		body: message,
		signal: AbortSignal.timeout(textDeadlineMilliseconds)
	}).catch(() => null);
	return response !== null && response.ok;
}

/**
 * Sends each text from the line's own number through Twilio. A text that fails is let go: it never holds up or breaks
 * a call. Answers how many were sent; none until the Twilio account id and auth token are both set.
 */
export async function sendTexts(from: string, texts: TextMessage[]): Promise<number> {
	const accountSid = twilioAccountSid();
	const authToken = twilioAuthToken();
	if (accountSid === null || authToken === null) return 0;
	const authorisation = `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString('base64')}`;
	const address = messagesAddress(accountSid);
	const messages = texts.map((text) => new URLSearchParams({ From: from, To: text.to, Body: text.body }));
	const sent = await Promise.all(messages.map((message) => sendText(address, authorisation, message)));
	return sent.filter((isSent) => isSent).length;
}
