/** What a signed-in session's access token says about itself: how far it has proved who it is, and which session it is. */
export type SessionClaims = { assuranceLevel: string; sessionId: string | null };

const passwordOnly = 'aal1';
const noClaims: SessionClaims = { assuranceLevel: passwordOnly, sessionId: null };

/**
 * Reads the claims of an access token the auth server has already accepted for this request (readSession asks it
 * with getUser), so they are only decoded here, never trusted on their own.
 */
export function readSessionClaims(accessToken: string | undefined): SessionClaims {
	const [, payload] = (accessToken ?? '').split('.');
	if (payload === undefined) return noClaims;
	try {
		const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
		return { assuranceLevel: String(claims.aal ?? passwordOnly), sessionId: claims.session_id ?? null };
	} catch {
		return noClaims;
	}
}
