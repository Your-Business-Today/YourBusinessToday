import type { SupabaseClient } from '@supabase/supabase-js';
import type { ArchivedCall, ArchivedCallInFull, CallGap } from '$lib/data/phoneLines/archivedCall';

type Row = Record<string, unknown>;

/** How many calls one page of the call log shows; an older page follows from the last one shown. */
export const callLogPageSize = 100;

const callColumns = 'id, caller, started_at, ended_at, ended_reason, summary, line:phone_lines!inner(line_code, name, organisation_id)';
const fullCallColumns = `${callColumns}, details, transcript`;

function textOrNull(value: unknown): string | null {
	return typeof value === 'string' ? value : null;
}

function parseArchivedCall(row: Row): ArchivedCall {
	const line = (row.line ?? {}) as Row;
	return {
		id: String(row.id),
		lineCode: String(line.line_code ?? ''),
		lineName: String(line.name ?? ''),
		caller: textOrNull(row.caller),
		startedAt: String(row.started_at),
		endedAt: textOrNull(row.ended_at),
		endedReason: textOrNull(row.ended_reason),
		summary: String(row.summary ?? '')
	};
}

function parseGap(row: Row): CallGap {
	return { from: String(row.gap_from), to: String(row.gap_to), reason: String(row.reason) };
}

/** The company's calls, newest first, a page at a time: those that started before the moment given, or the latest. */
export async function readCallsForCompany(supabase: SupabaseClient, organisationId: string, startedBefore: string | null): Promise<ArchivedCall[]> {
	let query = supabase.from('phone_line_agent_calls').select(callColumns).eq('line.organisation_id', organisationId);
	if (startedBefore !== null) query = query.lt('started_at', startedBefore);
	const { data, error } = await query.order('started_at', { ascending: false }).limit(callLogPageSize);
	if (error) throw error;
	const rows: unknown[] = data ?? [];
	return rows.map((row) => parseArchivedCall(row as Row));
}

/** One of the company's calls with its call details and transcript, or null when it holds no such call. */
export async function readCallForCompany(supabase: SupabaseClient, organisationId: string, callId: string): Promise<ArchivedCallInFull | null> {
	const { data, error } = await supabase
		.from('phone_line_agent_calls')
		.select(fullCallColumns)
		.eq('id', callId)
		.eq('line.organisation_id', organisationId)
		.maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return parseFullCall(data as Row);
}

/** The voice agent's own id of a kept call, which its messages and who it was passed to are held under. */
export async function readAgentCallIdOf(supabase: SupabaseClient, keptCallId: string): Promise<string | null> {
	const { data, error } = await supabase.from('phone_line_agent_calls').select('agent_call_id').eq('id', keptCallId).maybeSingle();
	if (error) throw error;
	return data === null ? null : String(data.agent_call_id);
}

function parseFullCall(row: Row): ArchivedCallInFull {
	const details = (row.details ?? {}) as Record<string, unknown>;
	return { ...parseArchivedCall(row), details, transcript: String(row.transcript ?? '') };
}

/** Every call the company's lines took that started in the stretch given, in full, for its weekly review. */
export async function readCallsForCompanyBetween(supabase: SupabaseClient, organisationId: string, from: string, to: string): Promise<ArchivedCallInFull[]> {
	const { data, error } = await supabase
		.from('phone_line_agent_calls')
		.select(fullCallColumns)
		.eq('line.organisation_id', organisationId)
		.gte('started_at', from)
		.lt('started_at', to)
		.order('started_at', { ascending: true });
	if (error) throw error;
	const rows: unknown[] = data ?? [];
	return rows.map((row) => parseFullCall(row as Row));
}

/** Every stretch of the last year whose calls could not be fetched, newest first. */
export async function readAllCallGaps(supabase: SupabaseClient): Promise<CallGap[]> {
	const { data, error } = await supabase.from('phone_line_call_gaps').select('gap_from, gap_to, reason').order('gap_from', { ascending: false });
	if (error) throw error;
	const rows: unknown[] = data ?? [];
	return rows.map((row) => parseGap(row as Row));
}
