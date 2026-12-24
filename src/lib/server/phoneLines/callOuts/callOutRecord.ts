import type { SupabaseClient } from '@supabase/supabase-js';
import { isUuid } from '$lib/data/isUuid';
import type { CallOut, CallOutEngineer } from '$lib/data/phoneLines/callOuts/callOut';

type Row = Record<string, unknown>;

export const callOutTable = 'phone_line_call_outs';
export const callOutEngineerTable = 'phone_line_call_out_engineers';

export const callOutColumns =
	'id, phone_line_id, agent_call_id, message, caller_number, taken_at, accepted_by, finished_at, cancelled_at, ' +
	'line:phone_lines!inner(number, organisation_id, review_link, organisation:organisations(name))';

const latestCallOutCount = 50;

function textOrNothing(value: unknown): string | null {
	return typeof value === 'string' ? value : null;
}

export function parseCallOut(row: Row): CallOut {
	const line = (row.line ?? {}) as Row;
	const organisation = (line.organisation ?? {}) as Row;
	return {
		id: String(row.id),
		phoneLineId: String(row.phone_line_id),
		agentCallId: String(row.agent_call_id),
		lineNumber: String(line.number ?? ''),
		companyName: String(organisation.name ?? ''),
		message: String(row.message),
		callerNumber: textOrNothing(row.caller_number),
		takenAt: String(row.taken_at),
		acceptedBy: textOrNothing(row.accepted_by),
		finishedAt: textOrNothing(row.finished_at),
		cancelledAt: textOrNothing(row.cancelled_at)
	};
}

function parseEngineer(row: Row): CallOutEngineer {
	return { token: String(row.token), name: String(row.name), number: String(row.number) };
}

/** Everyone texted about a call-out. */
export async function engineersTextedAbout(service: SupabaseClient, callOutId: string): Promise<CallOutEngineer[]> {
	const { data, error } = await service.from(callOutEngineerTable).select('token, name, number').eq('call_out_id', callOutId);
	if (error) throw error;
	return (data ?? []).map(parseEngineer);
}

/** The call-out an engineer's link opens and whose link it is, or null for a token that opens none. */
export async function readCallOutByToken(service: SupabaseClient, token: string): Promise<{ callOut: CallOut; engineer: CallOutEngineer } | null> {
	if (!isUuid(token)) return null;
	const columns = `token, name, number, call_out:${callOutTable}(${callOutColumns})`;
	const { data, error } = await service.from(callOutEngineerTable).select(columns).eq('token', token).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	const row = data as unknown as Row;
	return { callOut: parseCallOut(row.call_out as Row), engineer: parseEngineer(row) };
}

/** A company's latest call-outs, newest first. */
export async function latestCallOutsOf(service: SupabaseClient, organisationId: string): Promise<CallOut[]> {
	const { data, error } = await service
		.from(callOutTable)
		.select(callOutColumns)
		.eq('line.organisation_id', organisationId)
		.order('taken_at', { ascending: false })
		.limit(latestCallOutCount);
	if (error) throw error;
	return (data ?? []).map((row) => parseCallOut(row as unknown as Row));
}
