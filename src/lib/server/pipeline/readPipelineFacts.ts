import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates, type ApproachState } from '$lib/data/approaches/approachRules';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { invitationsTable } from '$lib/server/preOnboarding/preOnboardingRecord';
import { nothingYet, type PipelineFacts } from '$lib/data/pipeline/pipelineFacts';
import { readEveryRow } from './readEveryRow';
import { readSuppressedCompanies } from '$lib/server/register/registerWriter';

type ApproachFacts = Pick<PipelineFacts, 'approachState' | 'isWrittenFromResearch' | 'subject' | 'sentAt'>;
type ReplyFacts = Pick<PipelineFacts, 'hasReplied' | 'replySummary' | 'meetingAt'>;

/** Every picked firm with what is known of its way through the pipeline, the newest picked first. */
export async function readPipelineFacts(supabase: SupabaseClient): Promise<PipelineFacts[]> {
	const [picked, approaches, replies, findingCounts, suppressed] = await Promise.all([
		readEveryRow((first, last) => supabase.from('picked_prospects').select('company_number, picked_at, email').order('picked_at', { ascending: false }).range(first, last)),
		readLatestApproaches(supabase),
		readReplies(supabase),
		readFindingCounts(supabase),
		readSuppressedCompanies(supabase)
	]);
	return picked.map((row) => {
		const companyNumber = row.company_number as string;
		const firm = { companyNumber, pickedAt: row.picked_at as string, hasEmail: (row.email ?? '') !== '' };
		const kept = { findingCount: findingCounts.get(companyNumber) ?? 0, isSuppressed: suppressed.has(companyNumber) };
		return { ...firm, ...nothingYet, ...kept, ...approaches.get(companyNumber), ...replies.get(companyNumber) };
	});
}

/** Each firm's latest approach that was not taken out. */
export function approachFactsOf(row: Record<string, unknown>): ApproachFacts {
	const isWrittenFromResearch = (row.paragraph_findings ?? null) !== null;
	return { approachState: row.state as ApproachState, isWrittenFromResearch, subject: row.subject as string, sentAt: (row.sent_at ?? null) as string | null };
}

export function replyFactsOf(row: Record<string, unknown>): ReplyFacts {
	return { hasReplied: true, replySummary: row.reply_summary as string, meetingAt: (row.meeting_at ?? null) as string | null };
}

async function readLatestApproaches(supabase: SupabaseClient): Promise<Map<string, ApproachFacts>> {
	const columns = 'company_number, state, subject, sent_at, paragraph_findings';
	const rows = await readEveryRow((first, last) =>
		supabase.from(approachTables.approaches).select(columns).neq('state', approachStates.removed).order('drafted_at').range(first, last)
	);
	return new Map(rows.map((row) => [row.company_number as string, approachFactsOf(row)]));
}

async function readReplies(supabase: SupabaseClient): Promise<Map<string, ReplyFacts>> {
	const rows = await readEveryRow((first, last) => supabase.from(invitationsTable).select('company_number, reply_summary, meeting_at').order('replied_at').range(first, last));
	return new Map(rows.map((row) => [row.company_number as string, replyFactsOf(row)]));
}

async function readFindingCounts(supabase: SupabaseClient): Promise<Map<string, number>> {
	const rows = await readEveryRow((first, last) => supabase.from('prospect_research_findings').select('company_number').range(first, last));
	const counts = new Map<string, number>();
	for (const row of rows) counts.set(row.company_number as string, (counts.get(row.company_number as string) ?? 0) + 1);
	return counts;
}
