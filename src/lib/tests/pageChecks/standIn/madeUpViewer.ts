/** The made-up person every signed-in page is opened as, in the shape Supabase's auth answers. */
export const madeUpViewer = {
	id: '11111111-1111-4111-8111-111111111111',
	aud: 'authenticated',
	role: 'authenticated',
	email: 'sam.carter@example.test',
	app_metadata: {},
	user_metadata: {},
	created_at: '2026-01-05T09:00:00Z'
};

const longAfterAnyCheck = 4102444800;

/** The sign-in session the made-up person is in, as its access token names it. */
export const madeUpSessionId = '44444444-4444-4444-8444-444444444444';
const cookieOpening = 'base64-';

/** The cookie that signs the made-up viewer in at a site whose Supabase is the stand-in at this address. */
export function signedInCookieFor(standInAddress: string): { name: string; value: string } {
	const { hostname } = new URL(standInAddress);
	const [firstLabel] = hostname.split('.');
	const session = {
		access_token: madeUpToken(),
		token_type: 'bearer',
		expires_in: 3600,
		expires_at: longAfterAnyCheck,
		refresh_token: 'made-up-refresh-token',
		user: madeUpViewer
	};
	return { name: `sb-${firstLabel}-auth-token`, value: `${cookieOpening}${encoded(session)}` };
}

function madeUpToken(): string {
	const header = { alg: 'HS256', typ: 'JWT' };
	const claims = { sub: madeUpViewer.id, session_id: madeUpSessionId, exp: longAfterAnyCheck, role: madeUpViewer.role, aud: madeUpViewer.aud };
	return [encoded(header), encoded(claims), 'made-up-signature'].join('.');
}

function encoded(value: unknown): string {
	return Buffer.from(JSON.stringify(value)).toString('base64url');
}
