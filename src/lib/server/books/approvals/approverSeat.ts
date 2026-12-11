import type { SupabaseClient } from '@supabase/supabase-js';
import { readChosenApprovers } from '$lib/server/books/approvers/chosenApprovers';
import { holdsApproverRole } from './holdsApproverRole';

/** Whether the signed-in person decides approvals at the organisation: they hold the role that approves invoices. */
export async function canApproveAt(supabase: SupabaseClient, organisationId: string, accountId: string): Promise<boolean> {
	const chosen = await readChosenApprovers(supabase, organisationId);
	return holdsApproverRole(supabase, { organisationId, accountId }, chosen.invoice);
}
