import { describe, expect, it } from 'vitest';
import { readSessionClaims } from './sessionClaims';

function tokenWith(claims: Record<string, unknown>): string {
	const encoded = (value: unknown) => Buffer.from(JSON.stringify(value)).toString('base64url');
	return [encoded({ alg: 'HS256' }), encoded(claims), 'signature'].join('.');
}

describe('the claims of a session', () => {
	it('reads the assurance level and the session', () => {
		const token = tokenWith({ aal: 'aal2', session_id: 'b0c1d2e3-0000-4000-8000-000000000001' });
		expect(readSessionClaims(token)).toEqual({ assuranceLevel: 'aal2', sessionId: 'b0c1d2e3-0000-4000-8000-000000000001' });
	});

	it('counts a token with no level as the password alone', () => {
		expect(readSessionClaims(tokenWith({}))).toEqual({ assuranceLevel: 'aal1', sessionId: null });
	});

	it('counts no token, or a broken one, as the password alone', () => {
		expect(readSessionClaims(undefined)).toEqual({ assuranceLevel: 'aal1', sessionId: null });
		expect(readSessionClaims('a.%%%.c')).toEqual({ assuranceLevel: 'aal1', sessionId: null });
	});
});
