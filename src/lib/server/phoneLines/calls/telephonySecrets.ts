import { env } from '$env/dynamic/private';

function secretOrNothing(value: string | undefined): string | null {
	const secret = value ?? '';
	return secret.length === 0 ? null : secret;
}

/** The Twilio account's auth token (TWILIO_AUTH_TOKEN); null until set, so every call to the phone line doors is refused. */
export function twilioAuthToken(): string | null {
	return secretOrNothing(env.TWILIO_AUTH_TOKEN);
}

/** The voice agent's private API key (VAPI_PRIVATE_KEY); null until set, so no call can be handed to the agent. */
export function voiceAgentKey(): string | null {
	return secretOrNothing(env.VAPI_PRIVATE_KEY);
}

/** What the receptionist on ElevenLabs needs: the account's API key, and the secret its webhooks are signed with. */
export type ReceptionistSecrets = { apiKey: string; webhookSecret: string };

/**
 * The receptionist's secrets (ELEVENLABS_API_KEY and ELEVENLABS_WEBHOOK_SECRET); null until both are set, so no call
 * is handed to it before the end of that call can take its minutes.
 */
export function receptionistSecrets(): ReceptionistSecrets | null {
	const apiKey = secretOrNothing(env.ELEVENLABS_API_KEY);
	const webhookSecret = secretOrNothing(env.ELEVENLABS_WEBHOOK_SECRET);
	return apiKey === null || webhookSecret === null ? null : { apiKey, webhookSecret };
}

/** The Twilio account's id (TWILIO_ACCOUNT_SID); null until set, so no text is sent after a call. */
export function twilioAccountSid(): string | null {
	return secretOrNothing(env.TWILIO_ACCOUNT_SID);
}

/** The secret the voice agent sends with each webhook (VAPI_WEBHOOK_SECRET); null until set, so every webhook is refused. */
export function voiceAgentWebhookSecret(): string | null {
	return secretOrNothing(env.VAPI_WEBHOOK_SECRET);
}
