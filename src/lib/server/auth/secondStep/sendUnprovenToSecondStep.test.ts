import { describe, expect, it } from 'vitest';
import { sendUnprovenToSecondStep } from './sendUnprovenToSecondStep';
import type { SecondStepStanding } from './secondStepStanding';

function localsWhere(isPassed: boolean, mustSetUp = false): App.Locals {
	const standing: SecondStepStanding = { accountId: 'a', emailAddress: 'a@example.test', method: 'emailed_code', isPassed, mustSetUp, sessionId: 's' };
	return { readSecondStep: async () => standing } as unknown as App.Locals;
}

async function whereSent(isPassed: boolean, address: string, mustSetUp = false): Promise<string | null> {
	try {
		await sendUnprovenToSecondStep(localsWhere(isPassed, mustSetUp), new URL(address, 'https://portal.yourbusiness.today'));
		return null;
	} catch (thrown) {
		return (thrown as { location: string }).location;
	}
}

describe('a sign-in that has not given its second step', () => {
	it.each([
		['a signed-in page', '/projects', '/account/second-step?next=%2Fprojects'],
		['the account page, where the second step is removed', '/account', '/account/second-step?next=%2Faccount'],
		['the connector login', '/oauth/authorize?client_id=c', '/account/second-step?next=%2Foauth%2Fauthorize%3Fclient_id%3Dc'],
		['an endpoint', '/api/projects', '/account/second-step?next=%2Fapi%2Fprojects']
	])('is sent from %s to the second step', async (_case, address, expected) => {
		expect(await whereSent(false, address)).toBe(expected);
	});

	it.each([['the second-step page', '/account/second-step'], ['the sign-in callback', '/auth/callback?code=x']])(
		'still reaches %s',
		async (_case, address) => {
			expect(await whereSent(false, address)).toBeNull();
		}
	);

	it('sends a member of staff with no second step to add one', async () => {
		expect(await whereSent(true, '/projects', true)).toBe('/account/second-step?next=%2Fprojects');
	});

	it('goes anywhere once the second step is given', async () => {
		expect(await whereSent(true, '/projects')).toBeNull();
	});
});
