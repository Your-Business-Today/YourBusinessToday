import type { SupabaseClient } from '@supabase/supabase-js';
import { ukClockAt } from '$lib/data/ukClock';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { refreshHmrcTokens, type HmrcTokens } from './hmrcSignIn';
import type { HmrcConnection, HmrcEnvironment } from '$lib/data/books/hmrc/hmrcConnection';
import type { HmrcAccess } from './hmrcAccess';

/** Who signed which organisation in, and the tokens HMRC gave; no one signs in when a sign-in is only renewed. */
export type HmrcSigningIn = { organisationId: string; tokens: HmrcTokens; environment: HmrcEnvironment; connectedBy: string | null };

type ConnectionRow = { hmrc_environment: HmrcEnvironment; connected_at: string };

const renewalMarginInMilliseconds = 60000;

/** The organisation's sign-in, or null when it has none, or the table is not there yet. */
export async function findHmrcConnection(supabase: SupabaseClient, organisationId: string): Promise<HmrcConnection | null> {
	const query = supabase.from('books_hmrc_connections').select('hmrc_environment, connected_at').eq('organisation_id', organisationId);
	const { data, error } = await query.maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error !== null) throw error;
	const row = data as ConnectionRow | null;
	if (row === null) return null;
	return { environment: row.hmrc_environment, connectedOn: ukClockAt(new Date(row.connected_at)).date };
}

/** Keeps the tokens in Vault and the sign-in beside them, in one step of the database; tokens kept before are replaced. */
export async function keepHmrcTokens(supabase: SupabaseClient, signingIn: HmrcSigningIn): Promise<void> {
	const { organisationId, tokens, environment, connectedBy } = signingIn;
	const { error } = await supabase.rpc('keep_hmrc_tokens', {
		target_organisation: organisationId,
		tokens: JSON.stringify(tokens),
		environment,
		expires_at: tokens.expiresAt,
		connecting_account: connectedBy
	});
	if (error !== null) throw new Error(`The HMRC sign-in could not be kept: ${error.message}`);
}

/** The organisation's tokens, renewed first when the access token has run out or is about to, or null when it is not signed in. */
export async function freshHmrcTokens(supabase: SupabaseClient, access: HmrcAccess, organisationId: string): Promise<HmrcTokens | null> {
	const { data, error } = await supabase.rpc('read_hmrc_tokens', { target_organisation: organisationId });
	if (error !== null) throw new Error(`The HMRC sign-in could not be read: ${error.message}`);
	if (data === null) return null;
	const kept = JSON.parse(data as string) as HmrcTokens;
	const renewalDue = Date.parse(kept.expiresAt) - renewalMarginInMilliseconds;
	if (Date.now() < renewalDue) return kept;
	const renewed = await refreshHmrcTokens(access, kept.refreshToken);
	await keepHmrcTokens(supabase, { organisationId, tokens: renewed, environment: access.environment, connectedBy: null });
	return renewed;
}
