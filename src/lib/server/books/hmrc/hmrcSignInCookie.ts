import type { Cookies } from '@sveltejs/kit';
import { hmrcSignedInPath } from './hmrcSignIn';

/** Which organisation a person set off to sign in to HMRC, and the state HMRC must send back for the sign-in to be theirs. */
export type HmrcSignInStarted = { state: string; organisationId: string };

const cookieName = 'hmrc_sign_in';
const separator = ':';
const tenMinutesInSeconds = 600;

/** Remembers the sign-in in the person's own browser, for HMRC's return to the signed-in path alone. */
export function rememberHmrcSignIn(cookies: Cookies, started: HmrcSignInStarted): void {
	const value = `${started.state}${separator}${started.organisationId}`;
	cookies.set(cookieName, value, { path: hmrcSignedInPath, httpOnly: true, secure: true, sameSite: 'lax', maxAge: tenMinutesInSeconds });
}

/** The sign-in this browser set off on, forgotten as it is read so it is used once, or null when there is none. */
export function takeHmrcSignIn(cookies: Cookies): HmrcSignInStarted | null {
	const value = cookies.get(cookieName);
	cookies.delete(cookieName, { path: hmrcSignedInPath });
	if (value === undefined) return null;
	const [state, organisationId] = value.split(separator);
	if (state === undefined || organisationId === undefined) return null;
	return { state, organisationId };
}
