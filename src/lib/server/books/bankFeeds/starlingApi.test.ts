import { afterEach, describe, expect, it, vi } from 'vitest';
import { readStarlingAccount, StarlingRefusal } from './starlingApi';

const token = 'a-read-only-starling-token';
const accountsAnswer = { accounts: [{ accountUid: 'account-1', defaultCategory: 'category-1', name: 'Business' }] };

function answerWith(status: number, body: unknown) {
	const fetchStarling = vi.fn(async () => new Response(JSON.stringify(body), { status }));
	vi.stubGlobal('fetch', fetchStarling);
	return fetchStarling;
}

afterEach(() => vi.unstubAllGlobals());

describe("reading the token's account from Starling", () => {
	it('sends the token as a bearer token and reads the first account', async () => {
		const fetchStarling = answerWith(200, accountsAnswer);
		expect(await readStarlingAccount(token)).toEqual({ accountUid: 'account-1', categoryUid: 'category-1', name: 'Business' });
		const { calls } = fetchStarling.mock;
		const [[, request]] = calls as unknown as [string, RequestInit][];
		expect(request.headers).toMatchObject({ authorization: `Bearer ${token}` });
	});

	it('is refused in words a person can act on when Starling does not accept the token, never naming it', async () => {
		answerWith(401, {});
		const refusal = await readStarlingAccount(token).catch((failure: unknown) => failure);
		expect(refusal).toBeInstanceOf(StarlingRefusal);
		expect((refusal as Error).message).not.toContain(token);
	});

	it('names the read permissions when the token lacks one', async () => {
		answerWith(403, {});
		await expect(readStarlingAccount(token)).rejects.toThrow(/transaction:read/);
	});
});
