import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { isSignedByResend } from './resendSignature';

const key = Buffer.from('a webhook signing key of our own');
const secret = `whsec_${key.toString('base64')}`;
const now = new Date('2026-12-17T09:00:00Z');
const timestamp = String(now.getTime() / 1000);
const body = '{"type":"email.received","data":{"email_id":"e-1"}}';

function signed(content: string): string {
	return `v1,${createHmac('sha256', key).update(content).digest('base64')}`;
}

const headers = {
	id: 'msg_1',
	timestamp,
	signature: signed(`msg_1.${timestamp}.${body}`)
};

describe('a webhook call Resend signed', () => {
	it('is let in when the signature is over this id, time and body', () => {
		expect(isSignedByResend(body, headers, secret, now)).toBe(true);
	});

	it('is let in when one of several offered signatures matches', () => {
		expect(isSignedByResend(body, { ...headers, signature: `v1,bm90IGl0 ${headers.signature}` }, secret, now)).toBe(true);
	});

	it('is refused when the body was changed', () => {
		expect(isSignedByResend(body.replace('e-1', 'e-2'), headers, secret, now)).toBe(false);
	});

	it('is refused when a header is missing', () => {
		expect(isSignedByResend(body, { ...headers, signature: null }, secret, now)).toBe(false);
	});

	it('is refused when it was signed more than five minutes ago', () => {
		const later = new Date(now.getTime() + 6 * 60 * 1000);
		expect(isSignedByResend(body, headers, secret, later)).toBe(false);
	});

	it('is refused when signed with another secret', () => {
		const otherSecret = `whsec_${Buffer.from('somebody else').toString('base64')}`;
		expect(isSignedByResend(body, headers, otherSecret, now)).toBe(false);
	});
});
