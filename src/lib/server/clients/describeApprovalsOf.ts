import type { SupabaseClient } from '@supabase/supabase-js';
import { approvedStage, describeProspectApproval } from '$lib/data/prospectApproval';
import { getStaffDirectory } from '$lib/server/projects/getStaffDirectory';
import { findProspectApprovals } from './findProspectApprovals';
import type { Client } from './clientRecord';

/** "Approved to serve by … on …" for each Prospect among the clients, by client id. */
export async function describeApprovalsOf(supabase: SupabaseClient, clients: Client[]): Promise<Map<string, string>> {
	const prospectIds = clients.filter((client) => client.stage === approvedStage).map((client) => client.id);
	const [approvals, staffMembers] = await Promise.all([
		findProspectApprovals(supabase, prospectIds),
		getStaffDirectory(supabase)
	]);
	const sentences = new Map<string, string>();
	for (const [clientId, approval] of approvals) sentences.set(clientId, describeProspectApproval(approval, staffMembers));
	return sentences;
}
