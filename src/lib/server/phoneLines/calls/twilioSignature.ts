import { createHmac, timingSafeEqual } from 'node:crypto';

function signedText(address: string, parameters: Record<string, string>): string {
	const names = Object.keys(parameters).sort();
	return address + names.map((name) => `${name}${parameters[name]}`).join('');
}

/**
 * Whether Twilio signed a request to an address: the X-Twilio-Signature header is the base64 HMAC-SHA1, keyed by the
 * account's auth token, of the full address followed by every posted field's name and value in name order.
 */
export function isSignedByTwilio(authToken: string, address: string, parameters: Record<string, string>, signature: string): boolean {
	const expected = createHmac('sha1', authToken).update(signedText(address, parameters)).digest();
	const given = Buffer.from(signature, 'base64');
	return given.length === expected.length && timingSafeEqual(given, expected);
}
