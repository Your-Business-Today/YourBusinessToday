import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { discussionTable } from './discussionWriter';
import { isPostedByClaude } from '$lib/data/approachDiscussion/discussionMessage';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

const waitingToGo = [approachStates.drafted, approachStates.failed];
const lastWordColumns = 'posted_via, approach:prospect_approaches!inner(company_number, state)';

type LastWordRow = { posted_via: unknown; approach: { company_number: string } | { company_number: string }[] };

function addressedFirmOf({ approach }: LastWordRow): string {
	const [email] = [approach].flat();
	return email.company_number;
}

/**
 * The firms whose email waiting to go has a person's message as the last word of its discussion, by the firm the
 * email is addressed to: the ones a Claude has yet to answer. Empty until the table exists.
 */
export async function readNotesWaiting(supabase: SupabaseClient): Promise<Set<string>> {
	const said = supabase.from(discussionTable).select(lastWordColumns).in('approach.state', waitingToGo);
	const { data, error } = await said.order('created_at');
	if (isSchemaNotYetMigrated(error)) return new Set();
	if (error) throw error;
	const lastWordIsClaudes = new Map<string, boolean>();
	for (const row of data as LastWordRow[]) lastWordIsClaudes.set(addressedFirmOf(row), isPostedByClaude(row.posted_via));
	const waiting = [...lastWordIsClaudes].filter(([, isClaudes]) => !isClaudes).map(([companyNumber]) => companyNumber);
	return new Set(waiting);
}
