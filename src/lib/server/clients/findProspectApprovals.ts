import type { SupabaseClient } from '@supabase/supabase-js';
import { approvedStage, type ProspectApproval } from '$lib/data/prospectApproval';

type ApprovalRow = { client_id: string; actor_account_id: string | null; created_at: string };

/** Each client's latest move to Prospect, read from its history: who approved it to serve, and when. */
export async function findProspectApprovals(
	supabase: SupabaseClient,
	clientIds: string[]
): Promise<Map<string, ProspectApproval>> {
	const approvals = new Map<string, ProspectApproval>();
	if (clientIds.length === 0) return approvals;
	const { data, error } = await supabase
		.from('client_events')
		.select('client_id, actor_account_id, created_at')
		.in('client_id', clientIds)
		.eq('kind', 'stage_moved')
		.eq('detail->>to', approvedStage)
		.order('created_at', { ascending: false });
	if (error) throw error;
	for (const row of data as ApprovalRow[]) {
		if (approvals.has(row.client_id)) continue;
		approvals.set(row.client_id, { approverId: row.actor_account_id, approvedAt: row.created_at });
	}
	return approvals;
}
