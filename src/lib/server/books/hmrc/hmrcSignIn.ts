import type { HmrcAccess } from './hmrcAccess';
import { hmrcRefusalOf } from './hmrcRefusal';

/** Where HMRC sends the person back once they have signed in; it is registered on YBT's application as its redirect URI. */
export const hmrcSignedInPath = '/organisations/hmrc-signed-in';

/** What HMRC lets YBT do with a company's VAT once it is signed in: read its obligations and returns, and send returns. */
const vatScopes = 'read:vat write:vat';

/** A company's HMRC sign-in: the access token every call carries, the refresh token that renews it, and when it runs out. */
export type HmrcTokens = { accessToken: string; refreshToken: string; expiresAt: string };

type TokenAnswer = { access_token: string; refresh_token: string; expires_in: number };

const millisecondsInASecond = 1000;

/** The address on HMRC where the person signs in with the company's Government Gateway and lets YBT act for its VAT. */
export function hmrcSignInAddressOf(access: HmrcAccess, state: string, redirectUri: string): string {
	const query = new URLSearchParams({ response_type: 'code', client_id: access.clientId, scope: vatScopes, state, redirect_uri: redirectUri });
	return `${access.apiBase}/oauth/authorize?${query}`;
}

/** The tokens HMRC gives for the code it sent the person back with. */
export async function exchangeHmrcSignInCode(access: HmrcAccess, code: string, redirectUri: string): Promise<HmrcTokens> {
	return askForTokens(access, { grant_type: 'authorization_code', code, redirect_uri: redirectUri }, 'the sign-in');
}

/** New tokens for a sign-in whose access token has run out. */
export async function refreshHmrcTokens(access: HmrcAccess, refreshToken: string): Promise<HmrcTokens> {
	return askForTokens(access, { grant_type: 'refresh_token', refresh_token: refreshToken }, 'renewing the sign-in');
}

async function askForTokens(access: HmrcAccess, grant: Record<string, string>, whatWasAsked: string): Promise<HmrcTokens> {
	const body = new URLSearchParams({ ...grant, client_id: access.clientId, client_secret: access.clientSecret });
	const response = await fetch(`${access.apiBase}/oauth/token`, { method: 'POST', body });
	if (!response.ok) throw await hmrcRefusalOf(response, whatWasAsked);
	const answer = (await response.json()) as TokenAnswer;
	const expiresAt = new Date(Date.now() + answer.expires_in * millisecondsInASecond).toISOString();
	return { accessToken: answer.access_token, refreshToken: answer.refresh_token, expiresAt };
}
