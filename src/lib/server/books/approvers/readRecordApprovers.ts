import type { SupabaseClient } from '@supabase/supabase-js';
import { recordApproverListOf } from '$lib/data/books/approvers/recordApproverList';
import type { RecordApprover } from '$lib/data/books/approvers/recordApprovers';
import { readApproverPeople } from './approverPeople';
import { readChosenApprovers } from './chosenApprovers';

/** Who approves each kind of the organisation's records, and who holds that role today. */
export async function readRecordApprovers(supabase: SupabaseClient, organisationId: string): Promise<RecordApprover[]> {
	const [chosen, people] = await Promise.all([readChosenApprovers(supabase, organisationId), readApproverPeople(supabase, organisationId)]);
	return recordApproverListOf(chosen, people);
}
