import type { ClientStage } from '$lib/data/clientLifecycle';
import type { SupabaseClient } from '@supabase/supabase-js';
import { checkClientWebsite } from '$lib/server/websiteChecks/checkClientWebsite';
import { isApprovalMove } from '$lib/data/prospectApproval';
import { recordClientEvent } from './recordClientEvent';
import type { Client } from './clientRecord';
import type { WebsiteCheck } from '$lib/data/websiteCheck/websiteCheck';

/** Moves the client to the stage; one approved to Prospect has its website checked there and then. */
export async function moveClientStage(
	supabase: SupabaseClient,
	client: Client,
	stage: ClientStage,
	actorAccountId: string
): Promise<WebsiteCheck | null> {
	const { error } = await supabase
		.from('clients')
		.update({ lifecycle_stage: stage })
		.eq('id', client.id);
	if (error) throw error;
	await recordClientEvent(supabase, client.id, 'stage_moved', { to: stage }, actorAccountId);
	if (!isApprovalMove(stage)) return null;
	return checkClientWebsite(supabase, client, actorAccountId);
}
