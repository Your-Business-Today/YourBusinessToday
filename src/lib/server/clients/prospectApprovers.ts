import type { SupabaseClient } from '@supabase/supabase-js';
import { isApprovalMove, mayApproveProspects, prospectApprovalRefusal } from '$lib/data/prospectApproval';
import { getStaffDirectory } from '$lib/server/projects/getStaffDirectory';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { Client } from './clientRecord';
import type { ClientStage } from '$lib/data/clientLifecycle';

/** The accounts an organisation names as able to approve its leads to Prospect; none until the migration has run. */
export async function findProspectApprovers(supabase: SupabaseClient, organisationId: string): Promise<string[]> {
	const { data, error } = await supabase.rpc('prospect_approvers', { organisation: organisationId });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data as string[]).map(String);
}

/** Why this account may not move the client to the stage, or null when it may. */
export async function refuseUnapprovedMove(
	supabase: SupabaseClient,
	client: Client,
	stage: ClientStage,
	accountId: string
): Promise<string | null> {
	if (!isApprovalMove(stage)) return null;
	const approverIds = await findProspectApprovers(supabase, client.keptByOrganisationId);
	if (mayApproveProspects(approverIds, accountId)) return null;
	const staffMembers = await getStaffDirectory(supabase);
	const approverNames = staffMembers.filter((member) => approverIds.includes(member.id)).map((member) => member.name);
	return prospectApprovalRefusal(approverNames);
}
