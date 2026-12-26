import { postToTwilio } from './twilioRequest';

const messagesResource = 'Messages';

/** One text to send: the number it goes to and what it says. */
export type TextMessage = { to: string; body: string };

/**
 * Sends each text from the line's own number through Twilio. A text that fails is let go: it never holds up or breaks
 * a call. Answers how many were sent; none until the Twilio account id and auth token are both set.
 */
export async function sendTexts(from: string, texts: TextMessage[]): Promise<number> {
	const messages = texts.map((text) => new URLSearchParams({ From: from, To: text.to, Body: text.body }));
	const sent = await Promise.all(messages.map((message) => postToTwilio(messagesResource, message)));
	return sent.filter((isSent) => isSent).length;
}
