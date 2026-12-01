import { currentTermsVersion, termsAddresses, termsVersionPublishedOn } from '$lib/data/termsVersion';
import { hasAcceptedTerms } from '$lib/server/termsAcceptance/termsAcceptances';
import { toolResultOf } from './mcpContent';
import { jsonRpcVersion } from './mcpErrors';
import type { AccountStanding } from './resolveAccountStanding';
import type { McpRequest } from './readMcpRequest';
import type { SupabaseClient } from '@supabase/supabase-js';

type TermsGateCaller = Pick<AccountStanding, 'accountId' | 'email'> & { supabase: SupabaseClient };

const toolCallMethod = 'tools/call';

/**
 * The connector runs nothing for an account that has not accepted the terms in force, as the site shows it nothing
 * but the terms. Connecting, listing the tools and reading the doctrine stay open, so the caller's Claude can say why.
 */
export async function refusalUntilTermsAccepted(
	caller: TermsGateCaller,
	request: McpRequest,
	origin: string
): Promise<Record<string, unknown> | null> {
	if (request.method !== toolCallMethod) return null;
	const isAccepted = await hasAcceptedTerms(caller.supabase, {
		accountId: caller.accountId,
		termsVersion: currentTermsVersion
	});
	if (isAccepted) return null;
	const refusal = toolResultOf(termsRefusalSentence(caller, origin));
	return { jsonrpc: jsonRpcVersion, id: request.id, result: { resultType: 'complete', ...refusal, isError: true } };
}

function termsRefusalSentence(caller: TermsGateCaller, origin: string): string {
	const acceptancePage = `${origin}${termsAddresses.accept}`;
	return [
		`${caller.email} has not accepted the Your Business Today terms of ${termsVersionPublishedOn}, so nothing can be run through the connector yet.`,
		`Ask them to read and accept the terms at ${acceptancePage}, then try again. Nothing was done.`
	].join(' ');
}
