import { createHmac, timingSafeEqual } from 'node:crypto';

const secretPrefix = 'whsec_';
const signatureVersion = 'v1,';
const signatureSeparator = ' ';
const toleranceSeconds = 5 * 60;
const millisecondsPerSecond = 1000;

/** The three headers Resend (through Svix) signs every webhook call with. */
export type ResendSignatureHeaders = {
	id: string | null;
	timestamp: string | null;
	signature: string | null;
};

function signatureOf(secret: string, signedContent: string): Buffer {
	const key = Buffer.from(secret.slice(secretPrefix.length), 'base64');
	return createHmac('sha256', key).update(signedContent).digest();
}

function isRecent(timestamp: string, now: Date): boolean {
	const sentAtSeconds = Number(timestamp);
	if (!Number.isInteger(sentAtSeconds)) return false;
	const nowSeconds = Math.floor(now.getTime() / millisecondsPerSecond);
	return Math.abs(nowSeconds - sentAtSeconds) <= toleranceSeconds;
}

function matchesOneOf(expected: Buffer, signatureHeader: string): boolean {
	const offered = signatureHeader.split(signatureSeparator).filter((entry) => entry.startsWith(signatureVersion));
	return offered.some((entry) => {
		const candidate = Buffer.from(entry.slice(signatureVersion.length), 'base64');
		return candidate.length === expected.length && timingSafeEqual(candidate, expected);
	});
}

/**
 * Whether Resend signed this very body with the endpoint's secret within the last five minutes, as Svix signs it:
 * HMAC-SHA256 over "id.timestamp.body" with the secret after its whsec_ prefix, base64. Anything else is refused,
 * so nobody but Resend can put a reply on a firm.
 */
export function isSignedByResend(body: string, headers: ResendSignatureHeaders, secret: string, now = new Date()): boolean {
	const { id, timestamp, signature } = headers;
	if (id === null || timestamp === null || signature === null) return false;
	if (!isRecent(timestamp, now)) return false;
	return matchesOneOf(signatureOf(secret, `${id}.${timestamp}.${body}`), signature);
}
