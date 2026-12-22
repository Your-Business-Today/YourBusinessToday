import type { SupabaseClient } from '@supabase/supabase-js';
import { approachColumns, approachTables, parseApproachRow } from './approachRecord';
import { approachStates, type ApproachState } from '$lib/data/approaches/approachRules';
import type { ApproachDraft, ProspectApproach } from '$lib/data/approaches/approach';

const waitingToGo = [approachStates.drafted, approachStates.failed];

/** Keeps a drafted approach in the batch named; the database refuses a second approach to a firm not taken out. */
export async function insertApproach(supabase: SupabaseClient, batchId: string, draft: ApproachDraft, draftedBy: string): Promise<void> {
	const row = {
		batch_id: batchId,
		company_number: draft.companyNumber,
		to_email: draft.toEmail,
		subject: draft.subject,
		body: draft.body,
		paragraph_findings: draft.paragraphFindings,
		covered_company_numbers: draft.coveredCompanyNumbers,
		drafted_by: draftedBy
	};
	const { error } = await supabase.from(approachTables.approaches).insert(row);
	if (error) throw error;
}

/** The emails waiting to go, to the firms named or to any: drafted, or failed on an earlier try, and written from the firm's research; in ranked order, the ones nobody has placed after them, the oldest first. */
export async function readSendableDrafts(supabase: SupabaseClient, companyNumbers: string[] | null): Promise<ProspectApproach[]> {
	const waiting = supabase.from(approachTables.approaches).select(approachColumns).in('state', waitingToGo).not('paragraph_findings', 'is', null);
	const query = companyNumbers === null ? waiting : waiting.in('company_number', companyNumbers);
	const { data, error } = await query.order('ready_rank', { nullsFirst: false }).order('drafted_at');
	if (error) throw error;
	return data.map(parseApproachRow);
}

/** Takes out every email to the firm that has not gone, and answers how many. */
export async function takeOutFirmDrafts(supabase: SupabaseClient, companyNumber: string): Promise<number> {
	return takeOutDraftsTo(supabase, [companyNumber]);
}

/** Takes out every email to any of the firms named that has not gone, and answers how many. */
export async function takeOutDraftsTo(supabase: SupabaseClient, companyNumbers: string[]): Promise<number> {
	if (companyNumbers.length === 0) return 0;
	const query = supabase.from(approachTables.approaches).update({ state: approachStates.removed }).in('company_number', companyNumbers);
	const { data, error } = await query.in('state', waitingToGo).select('id');
	if (error) throw error;
	return data.length;
}

/** Records where one email got to when its send was tried. */
export async function markApproach(supabase: SupabaseClient, approachId: string, state: ApproachState): Promise<void> {
	const isSent = state === approachStates.sent;
	const row = isSent ? { state, sent_at: new Date().toISOString() } : { state };
	const { error } = await supabase.from(approachTables.approaches).update(row).eq('id', approachId);
	if (error) throw error;
}

/** How many approach emails have gone since the moment given. */
export async function countSentSince(supabase: SupabaseClient, since: string): Promise<number> {
	const query = supabase.from(approachTables.approaches).select('id', { count: 'exact', head: true });
	const { count, error } = await query.eq('state', approachStates.sent).gte('sent_at', since);
	if (error) throw error;
	return count ?? 0;
}

/** When the first approach email of all went, which the sending address's warm-up counts from; null before any has. */
export async function readFirstSentAt(supabase: SupabaseClient): Promise<string | null> {
	const query = supabase.from(approachTables.approaches).select('sent_at').eq('state', approachStates.sent).not('sent_at', 'is', null);
	const { data, error } = await query.order('sent_at').limit(1).maybeSingle();
	if (error) throw error;
	return (data?.sent_at as string | undefined) ?? null;
}

/** Whether any approach email, sent or not, is addressed to the mailbox given, which makes it a firm's and not our own. */
export async function isApproachedAddress(supabase: SupabaseClient, address: string): Promise<boolean> {
	const query = supabase.from(approachTables.approaches).select('id', { count: 'exact', head: true });
	const { count, error } = await query.eq('to_email', address);
	if (error) throw error;
	return (count ?? 0) > 0;
}
