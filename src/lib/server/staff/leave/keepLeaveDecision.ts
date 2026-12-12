import type { SupabaseClient } from '@supabase/supabase-js';
import { leaveTables } from './leaveStorage';
import type { LeaveDecision } from '$lib/data/staff/leave/leaveRules';

/** What became of a request, kept as a new row: the latest is in force. */
export type LeaveOutcome = { leaveRequestId: string; decision: LeaveDecision; reason: string; decidedBy: string };

export async function keepLeaveDecision(supabase: SupabaseClient, outcome: LeaveOutcome): Promise<void> {
	const { error } = await supabase.from(leaveTables.decisions).insert({
		leave_request_id: outcome.leaveRequestId,
		decision: outcome.decision,
		reason: outcome.reason,
		decided_by: outcome.decidedBy
	});
	if (error) throw error;
}
