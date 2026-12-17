import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates, type ApproachState } from '$lib/data/approaches/approachRules';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { invitationsTable } from '$lib/server/preOnboarding/preOnboardingRecord';
import { nothingYet, type PipelineFacts } from '$lib/data/pipeline/pipelineFacts';
import { shareGroupFacts } from '$lib/data/prospectLinks/groupFacts';
import { readEveryRow } from './readEveryRow';
import { readReadyRanks } from '$lib/server/approachRanking/rankWriter';
import { readLinkGroups } from '$lib/server/prospectLinks/readLinkGroups';
import { readSuppressedCompanies } from '$lib/server/register/registerWriter';
import { readReceivedReplyFacts } from './readReceivedReplyFacts';

type ApproachFacts = Pick<PipelineFacts, 'approachState' | 'isWrittenFromResearch' | 'subject' | 'sentAt' | 'draftedAt' | 'emailedCompanyNumber' | 'coveredCompanyNumbers'>;
type ReplyFacts = Pick<PipelineFacts, 'hasReplied' | 'replySummary' | 'meetingAt'>;

/**
 * Every picked firm with what is known of its way through the pipeline, linked firms sharing one email and one reply,
 * the newest picked first. A reply the site received moves a firm to Replied until someone records whether it wants
 * to hear more; one that said no leaves it on the suppressed list.
 */
export async function readPipelineFacts(supabase: SupabaseClient): Promise<PipelineFacts[]> {
	const [picked, approaches, replies, received, findingCounts, fits, suppressed, groups, ranks] = await Promise.all([
		readEveryRow((first, last) => supabase.from('picked_prospects').select('company_number, picked_at, email').order('picked_at', { ascending: false }).range(first, last)),
		readLatestApproaches(supabase),
		readReplies(supabase),
		readReceivedReplyFacts(supabase),
		readFindingCounts(supabase),
		readFits(supabase),
		readSuppressedCompanies(supabase),
		readLinkGroups(supabase),
		readReadyRanks(supabase)
	]);
	const firms = picked.map((row) => {
		const companyNumber = row.company_number as string;
		const firm = { companyNumber, pickedAt: row.picked_at as string, hasEmail: (row.email ?? '') !== '' };
		const isSuppressed = suppressed.has(companyNumber);
		const kept = { findingCount: findingCounts.get(companyNumber) ?? 0, fit: fits.get(companyNumber) ?? null, isSuppressed };
		const receivedReply = isSuppressed ? undefined : received.get(companyNumber);
		const replied = { ...receivedReply, ...replies.get(companyNumber) };
		return { ...firm, ...nothingYet, ...kept, ...approaches.get(companyNumber), readyRank: ranks.get(companyNumber) ?? null, ...replied };
	});
	return shareGroupFacts(firms, groups);
}

/** Each firm's latest approach that was not taken out. */
export function approachFactsOf(row: Record<string, unknown>): ApproachFacts {
	const isWrittenFromResearch = (row.paragraph_findings ?? null) !== null;
	const written = { approachState: row.state as ApproachState, isWrittenFromResearch, subject: row.subject as string, sentAt: (row.sent_at ?? null) as string | null };
	const regarding = { emailedCompanyNumber: row.company_number as string, coveredCompanyNumbers: (row.covered_company_numbers ?? []) as string[] };
	return { ...written, draftedAt: row.drafted_at as string, ...regarding };
}

export function replyFactsOf(row: Record<string, unknown>): ReplyFacts {
	return { hasReplied: true, replySummary: row.reply_summary as string, meetingAt: (row.meeting_at ?? null) as string | null };
}

async function readLatestApproaches(supabase: SupabaseClient): Promise<Map<string, ApproachFacts>> {
	const columns = 'company_number, state, subject, sent_at, drafted_at, paragraph_findings, covered_company_numbers';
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

async function readFits(supabase: SupabaseClient): Promise<Map<string, number>> {
	const rows = await readEveryRow((first, last) => supabase.from('prospect_summaries').select('company_number, fit').range(first, last));
	return new Map(rows.map((row) => [row.company_number as string, Number(row.fit)]));
}
