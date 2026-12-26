import { createHmac } from 'node:crypto';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const held = vi.hoisted(() => ({ secrets: null as { apiKey: string; webhookSecret: string } | null }));
vi.mock('../calls/telephonySecrets', () => ({ receptionistSecrets: () => held.secrets }));

const { isSignedByElevenLabs } = await import('./elevenLabsWebhook');
const { isCallKeyFor, callKeyFor } = await import('./callKey');

const webhookSecret = 'made-up-secret';
const moment = new Date('2026-12-26T10:00:00Z');
const minutesLater = (minutes: number) => new Date(moment.getTime() + minutes * 60_000);
const body = '{"type":"post_call_transcription"}';

function signatureAt(signed: Date, secret = webhookSecret): string {
	const seconds = Math.floor(signed.getTime() / 1000);
	return `t=${seconds},v0=${createHmac('sha256', secret).update(`${seconds}.${body}`).digest('hex')}`;
}

beforeEach(() => {
	held.secrets = { apiKey: 'made-up-key', webhookSecret };
});

describe('the end-of-call door', () => {
	it('lets in only what ElevenLabs signed, in the last half hour', () => {
		expect(isSignedByElevenLabs(signatureAt(moment), body, moment)).toBe(true);
		expect(isSignedByElevenLabs(signatureAt(moment), body, minutesLater(31))).toBe(false);
		expect(isSignedByElevenLabs(signatureAt(moment, 'another'), body, moment)).toBe(false);
		expect(isSignedByElevenLabs(signatureAt(moment), `${body} `, moment)).toBe(false);
		expect(isSignedByElevenLabs('', body, moment)).toBe(false);
	});
});

describe("the key a call opens its line's doors with", () => {
	it('opens that line alone, for an hour', () => {
		const key = callKeyFor(webhookSecret, 'line-one', moment);
		expect(isCallKeyFor(key, 'line-one', minutesLater(59))).toBe(true);
		expect(isCallKeyFor(key, 'line-two', moment)).toBe(false);
		expect(isCallKeyFor(key, 'line-one', minutesLater(61))).toBe(false);
		expect(isCallKeyFor('', 'line-one', moment)).toBe(false);
	});
});

describe('until the secrets are set', () => {
	it('keeps both doors shut', () => {
		held.secrets = null;
		expect(isSignedByElevenLabs(signatureAt(moment), body, moment)).toBe(false);
		expect(isCallKeyFor(callKeyFor(webhookSecret, 'line-one', moment), 'line-one', moment)).toBe(false);
	});
});
