import { timingSafeEqual } from 'node:crypto';
import { voiceAgentWebhookSecret } from './telephonySecrets';

const bearerPrefix = 'Bearer ';

function secretGiven(request: Request): string {
	const named = request.headers.get('x-vapi-secret');
	if (named !== null) return named;
	const authorisation = request.headers.get('authorization') ?? '';
	return authorisation.startsWith(bearerPrefix) ? authorisation.slice(bearerPrefix.length) : '';
}

/**
 * Whether the voice agent sent this webhook: it carries the shared secret as x-vapi-secret or as a Bearer token.
 * Until the secret is set every webhook is refused, so no email can be sent by anyone who finds the address.
 */
export function isFromVoiceAgent(request: Request): boolean {
	const secret = voiceAgentWebhookSecret();
	if (secret === null) return false;
	const given = Buffer.from(secretGiven(request));
	const expected = Buffer.from(secret);
	return given.length === expected.length && timingSafeEqual(given, expected);
}
