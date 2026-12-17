import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { isSignedByTwilio } from './twilioSignature';

const madeUpToken = 'made-up-auth-token';
const address = 'https://ybt.example/api/phone-lines/incoming';
const parameters = { To: '+447700900141', From: '+447700900999', CallSid: 'CA0123' };

function signatureOf(text: string): string {
	return createHmac('sha1', madeUpToken).update(text).digest('base64');
}

describe('a call Twilio signed', () => {
	const signature = signatureOf(`${address}CallSidCA0123From+447700900999To+447700900141`);

	it('is let in when the address and fields, in name order, match the signature', () => {
		expect(isSignedByTwilio(madeUpToken, address, parameters, signature)).toBe(true);
	});

	it('is refused when a field was changed on the way', () => {
		expect(isSignedByTwilio(madeUpToken, address, { ...parameters, To: '+447700900142' }, signature)).toBe(false);
	});

	it('is refused with no signature or one from another token', () => {
		expect(isSignedByTwilio(madeUpToken, address, parameters, '')).toBe(false);
		expect(isSignedByTwilio('another-token', address, parameters, signature)).toBe(false);
	});
});
