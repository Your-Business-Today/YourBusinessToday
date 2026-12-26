import type { SupabaseClient } from '@supabase/supabase-js';
import { callFetchWindow, callKeptSince } from '$lib/data/phoneLines/callFetchWindow';
import type { CallGap } from '$lib/data/phoneLines/archivedCall';
import { agentCallRow, type AgentCall, type AgentCallRow } from './agentCallRow';
import { fetchAgentCalls } from './fetchAgentCalls';

const archivedCalls = 'phone_line_agent_calls';
const callGaps = 'phone_line_call_gaps';
const callerMessages = 'phone_line_messages';
const passOns = 'phone_line_pass_ons';

/** What one fetch did: the calls kept, the moment it read up to, or why it read nothing. */
export type CallArchiving = { keptCount: number; fetchedAt: string | null; note: string };

async function readLinesByAgentNumber(service: SupabaseClient): Promise<Map<string, string>> {
	const { data, error } = await service.from('phone_lines').select('id, voice_agent_number_id').not('voice_agent_number_id', 'is', null);
	if (error) throw error;
	const lines = (data ?? []) as { id: string; voice_agent_number_id: string }[];
	return new Map(lines.map((line) => [line.voice_agent_number_id, line.id]));
}

function rowsFor(calls: AgentCall[], lineIds: Map<string, string>): { rows: AgentCallRow[]; refusals: string[]; offLineCount: number } {
	const onHeldLines = calls.filter((call) => lineIds.has(String(call.phoneNumberId)));
	const made = onHeldLines.map((call) => agentCallRow(call, lineIds.get(String(call.phoneNumberId)) ?? ''));
	const rows = made.filter((row): row is AgentCallRow => typeof row !== 'string');
	const refusals = made.filter((row): row is string => typeof row === 'string');
	return { rows, refusals, offLineCount: calls.length - onHeldLines.length };
}

/** Keeps calls in the call log, once for each of the voice agent's own ids however often one is given. */
export async function keepCalls(service: SupabaseClient, rows: AgentCallRow[]): Promise<void> {
	if (rows.length === 0) return;
	const { error } = await service.from(archivedCalls).upsert(rows, { onConflict: 'agent_call_id' });
	if (error) throw error;
}

async function recordGap(service: SupabaseClient, gap: CallGap | null): Promise<void> {
	if (gap === null) return;
	const { error } = await service.from(callGaps).insert({ gap_from: gap.from, gap_to: gap.to, reason: gap.reason });
	if (error) throw error;
}

async function deleteExpired(service: SupabaseClient, now: Date): Promise<void> {
	const keptSince = callKeptSince(now).toISOString();
	const calls = await service.from(archivedCalls).delete().lt('started_at', keptSince);
	if (calls.error) throw calls.error;
	const messages = await service.from(callerMessages).delete().lt('taken_at', keptSince);
	if (messages.error) throw messages.error;
	const passed = await service.from(passOns).delete().lt('passed_at', keptSince);
	if (passed.error) throw passed.error;
	const gaps = await service.from(callGaps).delete().lt('gap_to', keptSince);
	if (gaps.error) throw gaps.error;
}

function noteOf(keptCount: number, refusals: string[], offLineCount: number): string {
	const kept = `${keptCount} calls kept`;
	const offLines = offLineCount === 0 ? '' : `; ${offLineCount} on numbers no line holds were left out`;
	const refused = refusals.length === 0 ? '' : `; refused: ${refusals.join('; ')}`;
	return `${kept}${offLines}${refused}`;
}

/**
 * Reads every call the voice agent still holds into the call log, names as a gap the calls it let go before they
 * were read, and deletes calls, their messages, who they were passed to and gaps more than a year old. Nothing moves when the agent cannot be read, so the
 * next fetch measures any gap from the last one that worked.
 */
export async function archiveAgentCalls(service: SupabaseClient, now: Date, lastFetchedAt: string | null): Promise<CallArchiving> {
	const window = callFetchWindow(now, lastFetchedAt);
	const fetched = await fetchAgentCalls(window.from);
	if ('failure' in fetched) return { keptCount: 0, fetchedAt: null, note: fetched.failure };
	const { rows, refusals, offLineCount } = rowsFor(fetched.calls, await readLinesByAgentNumber(service));
	await keepCalls(service, rows);
	await recordGap(service, window.gap);
	await deleteExpired(service, now);
	return { keptCount: rows.length, fetchedAt: now.toISOString(), note: noteOf(rows.length, refusals, offLineCount) };
}
