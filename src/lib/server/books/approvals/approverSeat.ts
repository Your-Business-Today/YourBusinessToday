import type { SupabaseClient } from '@supabase/supabase-js';
import type { ChoosableRecordKind } from '$lib/data/books/approvers/recordApprovers';
import { readChosenApprovers } from '$lib/server/books/approvers/chosenApprovers';
import { holdsApproverRole } from './holdsApproverRole';

const invoicesByDefault: ChoosableRecordKind = 'invoice';

/** Whether the signed-in person decides approvals of a kind at the organisation: they hold the role that approves it. */
export async function canApproveAt(supabase: SupabaseClient, organisationId: string, accountId: string, approves = invoicesByDefault): Promise<boolean> {
	const chosen = await readChosenApprovers(supabase, organisationId);
	return holdsApproverRole(supabase, { organisationId, accountId }, chosen[approves]);
}
