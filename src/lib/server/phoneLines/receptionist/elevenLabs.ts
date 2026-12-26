import { receptionistRefusals } from '$lib/data/phoneLines/receptionist/receptionistRefusals';
import { receptionistSecrets } from '../calls/telephonySecrets';

const elevenLabsAddress = 'https://api.elevenlabs.io/v1/convai';

export const HttpMethods = { post: 'POST', patch: 'PATCH' } as const;

type Asking = { method: (typeof HttpMethods)[keyof typeof HttpMethods]; path: string; body: Record<string, unknown>; deadlineMilliseconds: number };

/** What ElevenLabs answered, in its own words, or why it gave no answer; isGone when it no longer holds what was asked for. */
export type ElevenLabsAnswer = { text: string } | { failure: string; isGone: boolean };

const notFound = 404;

/** Asks ElevenLabs for one thing with the account's key; until the receptionist's secrets are set nothing is sent. */
export async function askElevenLabs({ method, path, body, deadlineMilliseconds }: Asking): Promise<ElevenLabsAnswer> {
	const secrets = receptionistSecrets();
	if (secrets === null) return { failure: receptionistRefusals.notSwitchedOn, isGone: false };
	const response = await fetch(`${elevenLabsAddress}${path}`, {
		method,
		headers: { 'xi-api-key': secrets.apiKey, 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
		signal: AbortSignal.timeout(deadlineMilliseconds)
	}).catch(() => null);
	if (response === null) return { failure: 'ElevenLabs did not answer in time, so nothing was changed in YBT.', isGone: false };
	const refusal = `ElevenLabs refused with HTTP ${response.status}, so nothing was changed in YBT.`;
	if (!response.ok) return { failure: refusal, isGone: response.status === notFound };
	return { text: await response.text() };
}
