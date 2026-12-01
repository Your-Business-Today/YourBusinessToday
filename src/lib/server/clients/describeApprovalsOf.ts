import type { SupabaseClient } from '@supabase/supabase-js';
import { approvedStage, describeProspectApproval } from '$lib/data/prospectApproval';
import { describeWebsiteCheck, isWebsitePitch } from '$lib/data/websiteCheck/websiteCheck';
import { describePitchStanding } from '$lib/data/websitePitch/pitchSteps';
import { findPitchStandings } from '$lib/server/websitePitch/findPitchStandings';
import { findLatestWebsiteChecks } from '$lib/server/websiteChecks/websiteCheckStore';
import { getStaffDirectory } from '$lib/server/projects/getStaffDirectory';
import { findProspectApprovals } from './findProspectApprovals';
import type { Client } from './clientRecord';

/** For each Prospect among the clients, by client id: who approved it to serve and when, and how its website checked out. */
export async function describeApprovalsOf(supabase: SupabaseClient, clients: Client[]): Promise<Map<string, string>> {
	const prospectIds = clients.filter((client) => client.stage === approvedStage).map((client) => client.id);
	const [approvals, checks, standings, staffMembers] = await Promise.all([
		findProspectApprovals(supabase, prospectIds),
		findLatestWebsiteChecks(supabase, prospectIds),
		findPitchStandings(supabase, prospectIds),
		getStaffDirectory(supabase)
	]);
	const sentences = new Map<string, string>();
	for (const clientId of prospectIds) {
		const approval = approvals.get(clientId);
		const check = checks.get(clientId);
		const parts = [
			approval === undefined ? null : describeProspectApproval(approval, staffMembers),
			check === undefined ? 'Website not checked yet' : describeWebsiteCheck(check),
			isWebsitePitch(approvedStage, check ?? null) ? describePitchStanding(standings.get(clientId) ?? null) : null
		];
		sentences.set(clientId, parts.filter((part) => part !== null).join('. '));
	}
	return sentences;
}
