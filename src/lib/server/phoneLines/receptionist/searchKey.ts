import { createHmac, timingSafeEqual } from 'node:crypto';
import { receptionistSecrets } from '../calls/telephonySecrets';

const keyPurpose = 'receptionist-search';
const keyLifetimeSeconds = 3600;
const millisecondsInASecond = 1000;
const keyPattern = /^([0-9]{1,12})\.([0-9a-f]{64})$/;

function signatureOf(webhookSecret: string, lineId: string, expiresAt: string): string {
	return createHmac('sha256', webhookSecret).update(`${keyPurpose}.${lineId}.${expiresAt}`).digest('hex');
}

function secondsAt(moment: Date): number {
	return Math.floor(moment.getTime() / millisecondsInASecond);
}

/** The key one call carries to search its own line's pages: good for that line alone, and for an hour. */
export function searchKeyFor(webhookSecret: string, lineId: string, moment: Date): string {
	const expiresAt = String(secondsAt(moment) + keyLifetimeSeconds);
	return `${expiresAt}.${signatureOf(webhookSecret, lineId, expiresAt)}`;
}

/** Whether a search carries a key YBT gave a call on this line within the hour; never while the receptionist is switched off. */
export function isSearchKeyFor(key: string, lineId: string, moment: Date): boolean {
	const secrets = receptionistSecrets();
	const parts = keyPattern.exec(key);
	if (secrets === null || parts === null) return false;
	const [, expiresAt, signature] = parts;
	const expected = Buffer.from(signatureOf(secrets.webhookSecret, lineId, expiresAt));
	const isSigned = timingSafeEqual(Buffer.from(signature), expected);
	return isSigned && Number(expiresAt) > secondsAt(moment);
}
