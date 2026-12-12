import { bearerToken } from '$lib/server/tokens/bearerToken';
import { hasExpired } from '$lib/data/expiry';
import { hashSecret } from '$lib/server/oauth/oauthTokens';
import { resolveAccountStanding, type AccountStanding } from './resolveAccountStanding';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { SupabaseClient } from '@supabase/supabase-js';
import { oauthTokenKinds } from '$lib/server/oauth/oauthTokens';
import type { NamedCompany } from '$lib/server/owed/companyScope';

/** The account calling, and the company its connector address is fixed to when it came in by one. */
/** The signed-in caller; siteOrigin is the address their call reached, where a run they start in the background is knocked. */
export type McpCaller = AccountStanding & { supabase: SupabaseClient; fixedCompany?: NamedCompany; siteOrigin?: string };

const accessTokenPrefix = 'ybt_at_';

export async function resolveMcpCaller(request: Request): Promise<McpCaller | null> {
	const token = bearerToken(request);
	if (!token.startsWith(accessTokenPrefix)) return null;
	const supabase = supabaseServiceClient();
	const { data, error } = await supabase
		.from('oauth_tokens')
		.select('id, account_id, kind, expires_at, revoked_at')
		.eq('token_hash', hashSecret(token))
		.maybeSingle();
	if (error) throw error;
	if (data === null || data.kind !== oauthTokenKinds.access || data.revoked_at !== null) return null;
	if (hasExpired(data.expires_at)) return null;
	await stampUse(supabase, data.id);
	const standing = await resolveAccountStanding(supabase, data.account_id);
	if (standing === null) return null;
	return { ...standing, supabase, siteOrigin: new URL(request.url).origin };
}

async function stampUse(supabase: SupabaseClient, tokenId: string): Promise<void> {
	const { error } = await supabase
		.from('oauth_tokens')
		.update({ last_used_at: new Date().toISOString() })
		.eq('id', tokenId);
	if (error) throw error;
}

/**
 * The caller the connector's self-check reads as: an administrator, so it is offered every action the
 * build pipeline calls and reaches a real project. It only ever reads, whoever it reads as.
 */
export async function resolveSelfCheckCaller(supabase: SupabaseClient): Promise<McpCaller | null> {
	const { data, error } = await supabase
		.from('profiles')
		.select('id')
		.eq('is_admin', true)
		.order('id')
		.limit(1)
		.maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	const standing = await resolveAccountStanding(supabase, data.id as string);
	if (standing === null) return null;
	return { ...standing, supabase };
}
