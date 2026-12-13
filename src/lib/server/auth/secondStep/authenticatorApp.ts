import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { SupabaseClient, User } from '@supabase/supabase-js';

/** What the person scans, or types, into their authenticator app to add YBT to it. */
export type AuthenticatorSetUp = { factorId: string; qrCode: string; secret: string };

const authenticatorName = 'Your Business Today';
const codeNotRight = 'That code is not right. Type the code your app shows now.';
const couldNotStart = 'The authenticator app could not be set up just now. Try again in a minute.';
const unverified = 'unverified';

/** Starts adding an authenticator app, clearing any half-finished one first, since Supabase keeps one per name. */
export async function beginAuthenticatorApp(supabase: SupabaseClient, accountId: string): Promise<AuthenticatorSetUp | string> {
	await clearUnfinishedAuthenticators(accountId);
	const { mfa } = supabase.auth;
	const { data, error } = await mfa.enroll({ factorType: 'totp', friendlyName: authenticatorName });
	if (error !== null) return couldNotStart;
	const { id, totp } = data;
	return { factorId: id, qrCode: totp.qr_code, secret: totp.secret };
}

/** Checks a code against the app being added, or the app already added; a right code proves this session too. */
export async function proveAuthenticatorCode(supabase: SupabaseClient, factorId: string, code: string): Promise<string | null> {
	const { mfa } = supabase.auth;
	const { error } = await mfa.challengeAndVerify({ factorId, code });
	return error === null ? null : codeNotRight;
}

/** The authenticator app a person signs in with, if they have one. */
export function authenticatorOf(user: User): string | null {
	const factor = (user.factors ?? []).find(({ status }) => status !== unverified);
	return factor?.id ?? null;
}

async function clearUnfinishedAuthenticators(accountId: string): Promise<void> {
	const { admin } = supabaseServiceClient().auth;
	const { mfa } = admin;
	const { data } = await mfa.listFactors({ userId: accountId });
	const unfinished = (data?.factors ?? []).filter(({ status }) => status === unverified);
	await Promise.all(unfinished.map(({ id }) => mfa.deleteFactor({ id, userId: accountId })));
}
