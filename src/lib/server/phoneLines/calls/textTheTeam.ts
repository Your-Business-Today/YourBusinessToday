import { ringGroupOf } from '$lib/data/phoneLines/callWay';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { twilioAccountSid, twilioAuthToken } from './telephonySecrets';

const textDeadlineMilliseconds = 4000;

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
 * Texts everyone the line rings first, from the line's own number, so they all know how a call went. A text that
 * fails is let go: it never holds up or breaks the call. Answers how many texts were sent; none until the Twilio
 * account id and auth token are both set.
 */
export async function textTheTeam(line: PhoneLine, words: string): Promise<number> {
	const accountSid = twilioAccountSid();
	const authToken = twilioAuthToken();
	if (accountSid === null || authToken === null) return 0;
	const authorisation = `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString('base64')}`;
	const address = messagesAddress(accountSid);
	const messages = ringGroupOf(line).map((number) => new URLSearchParams({ From: line.number, To: number, Body: words }));
	const sent = await Promise.all(messages.map((message) => sendText(address, authorisation, message)));
	return sent.filter((isSent) => isSent).length;
}
