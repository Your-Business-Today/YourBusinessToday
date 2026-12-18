import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ringingLine } from '$lib/data/phoneLines/ringingLine.fixture';

const secrets = vi.hoisted(() => ({ TWILIO_ACCOUNT_SID: 'AC123', TWILIO_AUTH_TOKEN: 'token' as string | undefined }));
vi.mock('$env/dynamic/private', () => ({ env: secrets }));

const { textTheTeam } = await import('./textTheTeam');

const network = vi.fn(async () => new Response('{}', { status: 201 }));

beforeEach(() => {
	network.mockClear();
	secrets.TWILIO_AUTH_TOKEN = 'token';
	vi.stubGlobal('fetch', network);
});

afterEach(() => vi.unstubAllGlobals());

describe('texting the team after a call', () => {
	it("texts each phone the line rings first, from the line's own number", async () => {
		expect(await textTheTeam(ringingLine, 'Call from +447700900999.')).toBe(1);
		const { calls } = network.mock;
		const [address, request] = calls[0] as unknown as [string, RequestInit];
		expect(address).toBe('https://api.twilio.com/2010-04-01/Accounts/AC123/Messages.json');
		const message = request.body as URLSearchParams;
		expect(message.get('From')).toBe(ringingLine.number);
		expect(message.get('To')).toBe('+447700900150');
		expect(message.get('Body')).toBe('Call from +447700900999.');
	});

	it('sends nothing until the Twilio secrets are set', async () => {
		secrets.TWILIO_AUTH_TOKEN = undefined;
		expect(await textTheTeam(ringingLine, 'Call.')).toBe(0);
		expect(network).not.toHaveBeenCalled();
	});

	it('lets a text that fails go, so the call carries on', async () => {
		network.mockRejectedValueOnce(new Error('network down'));
		expect(await textTheTeam(ringingLine, 'Call.')).toBe(0);
	});
});
