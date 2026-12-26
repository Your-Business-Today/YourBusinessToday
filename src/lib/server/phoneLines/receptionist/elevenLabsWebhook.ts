import { createHmac, timingSafeEqual } from 'node:crypto';
import { receptionistSecrets } from '../calls/telephonySecrets';

const signaturePattern = /^t=([0-9]{1,12}),v0=([0-9a-f]{64})$/;
const longestDelaySeconds = 1800;
const millisecondsInASecond = 1000;

/**
 * Whether ElevenLabs signed this webhook within the last half hour, by its ElevenLabs-Signature header over the body as
 * it arrived. Until the receptionist's secrets are set every webhook is refused.
 */
export function isSignedByElevenLabs(signatureHeader: string, body: string, moment: Date): boolean {
	const secrets = receptionistSecrets();
	const parts = signaturePattern.exec(signatureHeader);
	if (secrets === null || parts === null) return false;
	const [, signedAt, signature] = parts;
	const expected = createHmac('sha256', secrets.webhookSecret).update(`${signedAt}.${body}`).digest('hex');
	const isSigned = timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
	const delaySeconds = Math.abs(moment.getTime() / millisecondsInASecond - Number(signedAt));
	return isSigned && delaySeconds <= longestDelaySeconds;
}
