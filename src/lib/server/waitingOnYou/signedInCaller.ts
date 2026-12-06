import { error } from '@sveltejs/kit';
import { resolveAccountStanding } from '$lib/server/mcp/resolveAccountStanding';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { McpCaller } from '$lib/server/mcp/resolveMcpCaller';

const forbiddenStatus = 403;

/**
 * The signed-in person as the connector knows them, so a page reads exactly what their Claude reads.
 * Like the connector it reads with the service client, so a linked login's asks and to-dos are found;
 * everything it reads is bounded by the reach worked out here first: the projects they own or are on.
 */
export async function requireSignedInCaller(accountId: string): Promise<McpCaller> {
	const supabase = supabaseServiceClient();
	const standing = await resolveAccountStanding(supabase, accountId);
	if (standing === null) error(forbiddenStatus, 'Your account cannot read this yet.');
	return { ...standing, supabase };
}
