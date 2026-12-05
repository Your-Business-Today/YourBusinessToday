import type { SupabaseClient } from '@supabase/supabase-js';
import { accountNameLookup } from '$lib/data/accountNames';
import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { isPostedByClaude, type DiscussionMessage } from '$lib/data/approachDiscussion/discussionMessage';
import { readMessageRows } from './discussionWriter';
import type { DiscussionKind } from '$lib/data/approachDiscussion/discussionRules';

const noLongerHere = 'Former account';

/** The discussion on one email, the oldest message first, each with who said it; empty when there is no email. */
export async function readDiscussion(supabase: SupabaseClient, approachId: string | null): Promise<DiscussionMessage[]> {
	if (approachId === null) return [];
	const rows = await readMessageRows(supabase, approachId);
	const authorIds = rows.flatMap((row) => (typeof row.author_account_id === 'string' ? [row.author_account_id] : []));
	const nameOf = accountNameLookup(await getAccountsById(supabase, authorIds));
	return rows.map((row) => parseMessageRow(row, nameOf));
}

function parseMessageRow(row: Record<string, unknown>, nameOf: (accountId: string) => string): DiscussionMessage {
	const authorId = row.author_account_id;
	const hasReplaced = typeof row.replaced_subject === 'string' && typeof row.replaced_body === 'string';
	return {
		id: row.id as string,
		kind: row.kind as DiscussionKind,
		body: row.body as string,
		isFromClaude: isPostedByClaude(row.posted_via),
		authorName: typeof authorId === 'string' ? nameOf(authorId) : noLongerHere,
		createdAt: row.created_at as string,
		replaced: hasReplaced ? { subject: row.replaced_subject as string, body: row.replaced_body as string } : null
	};
}
