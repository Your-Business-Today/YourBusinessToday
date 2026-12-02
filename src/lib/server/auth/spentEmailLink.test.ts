import { describe, expect, it, vi } from 'vitest';
import { destinationAfterSpentLink, spentLinkSignInPath } from './spentEmailLink';

vi.mock('./destinationAfterSignIn', () => ({
	destinationAfterSignIn: async (_locals: App.Locals, requested: string | null) => requested
}));

function localsSignedInAs(user: { id: string } | null): App.Locals {
	return { safeGetSession: async () => ({ user }) } as unknown as App.Locals;
}

describe('destinationAfterSpentLink', () => {
	it('sends someone signed out to sign in, told the link is spent', async () => {
		const destination = await destinationAfterSpentLink(localsSignedInAs(null), '/account/set-password');
		expect(destination).toBe(spentLinkSignInPath);
	});

	it('sends someone still signed in on to set their password, where the terms do not stop them', async () => {
		const destination = await destinationAfterSpentLink(
			localsSignedInAs({ id: 'katie' }),
			'/account/set-password'
		);
		expect(destination).toBe('/account/set-password');
	});
});
