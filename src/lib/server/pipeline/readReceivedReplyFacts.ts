import type { SupabaseClient } from '@supabase/supabase-js';
import { receivedRepliesTable } from '$lib/server/receivedReplies/receivedRepliesTable';
import { replyFirstLine } from '$lib/data/receivedReplies/replyFirstLine';
import { readEveryRow } from './readEveryRow';
import type { PipelineFacts } from '$lib/data/pipeline/pipelineFacts';

/** What a reply the site received says of its firm: it replied, in the first line it wrote. */
export type ReceivedReplyFacts = Pick<PipelineFacts, 'hasReplied' | 'replySummary'>;

const replyColumns = 'company_number, subject, text_body';

function factsByFirm(rows: Record<string, unknown>[]): Map<string, ReceivedReplyFacts> {
	return new Map(
		rows.map((row) => [
			row.company_number as string,
			{
				hasReplied: true,
				replySummary: replyFirstLine(row.text_body as string, row.subject as string)
			}
		])
	);
}

/** The latest reply received from each firm whose reply was matched to its approach, for the whole Pipeline. */
export async function readReceivedReplyFacts(supabase: SupabaseClient): Promise<Map<string, ReceivedReplyFacts>> {
	const rows = await readEveryRow((first, last) =>
		supabase.from(receivedRepliesTable).select(replyColumns).not('company_number', 'is', null).order('received_at').range(first, last)
	);
	return factsByFirm(rows);
}

/** The latest reply received from any of these firms, for one firm's card and the firms linked with it. */
export async function readReceivedReplyFactsOf(supabase: SupabaseClient, companyNumbers: string[]): Promise<ReceivedReplyFacts | null> {
	const query = supabase.from(receivedRepliesTable).select(replyColumns).in('company_number', companyNumbers);
	const { data, error } = await query.order('received_at', { ascending: false }).limit(1).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return factsByFirm([data]).get(data.company_number as string) ?? null;
}
