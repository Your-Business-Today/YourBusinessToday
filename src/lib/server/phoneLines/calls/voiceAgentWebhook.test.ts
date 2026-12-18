import { describe, expect, it, vi } from 'vitest';

const secrets = vi.hoisted(() => ({ webhook: null as string | null }));
vi.mock('./telephonySecrets', () => ({ voiceAgentWebhookSecret: () => secrets.webhook }));

const { isFromVoiceAgent } = await import('./voiceAgentWebhook');

function webhookWith(headers: Record<string, string>): Request {
	return new Request('https://ybt.example/api/phone-lines/call-ended', { method: 'POST', headers });
}

describe('letting in only the voice agent’s webhooks', () => {
	it('refuses every webhook until the secret is set', () => {
		secrets.webhook = null;
		expect(isFromVoiceAgent(webhookWith({ 'x-vapi-secret': '' }))).toBe(false);
	});

	it('lets in the secret sent as x-vapi-secret or as a Bearer token', () => {
		secrets.webhook = 'shared-secret';
		expect(isFromVoiceAgent(webhookWith({ 'x-vapi-secret': 'shared-secret' }))).toBe(true);
		expect(isFromVoiceAgent(webhookWith({ authorization: 'Bearer shared-secret' }))).toBe(true);
	});

	it('refuses a wrong or missing secret', () => {
		secrets.webhook = 'shared-secret';
		expect(isFromVoiceAgent(webhookWith({ 'x-vapi-secret': 'shared-secrex' }))).toBe(false);
		expect(isFromVoiceAgent(webhookWith({}))).toBe(false);
	});
});
