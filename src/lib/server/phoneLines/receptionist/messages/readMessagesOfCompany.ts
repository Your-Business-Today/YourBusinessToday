import type { SupabaseClient } from '@supabase/supabase-js';
import type { CallerMessage } from '$lib/data/phoneLines/receptionist/callerMessage';
import { landingWords, whoRang } from '$lib/data/phoneLines/receptionist/callerMessageWords';
import type { CompanyMessage } from '$lib/data/phoneLines/receptionist/companyMessage';
import { getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import { callLogPageSize } from '$lib/server/phoneLines/archive/readCallArchive';
import { callerMessageColumns, callerMessagesTable, parseCallerMessage } from './callerMessageRecord';

type Row = Record<string, unknown>;

const keptCallsTable = 'phone_line_agent_calls';
const companyMessageColumns = `${callerMessageColumns}, line:phone_lines!inner(line_code, organisation_id)`;

async function readKeptCallIdsOf(supabase: SupabaseClient, messages: CallerMessage[]): Promise<Map<string, string>> {
	if (messages.length === 0) return new Map();
	const callIds = [...new Set(messages.map(({ callId }) => callId))];
	const { data, error } = await supabase.from(keptCallsTable).select('id, agent_call_id').in('agent_call_id', callIds);
	if (error) throw error;
	const calls: Row[] = data ?? [];
	return new Map(calls.map((call) => [String(call.agent_call_id), String(call.id)]));
}

function lineCodeOf(row: Row): string {
	const line = (row.line ?? {}) as Row;
	return String(line.line_code ?? '');
}

async function companyMessagesFrom(supabase: SupabaseClient, organisationId: string, rows: Row[]): Promise<CompanyMessage[]> {
	const messages = rows.map(parseCallerMessage);
	const [people, keptCallIds] = await Promise.all([getMembersOfOrganisation(supabase, organisationId), readKeptCallIdsOf(supabase, messages)]);
	const nameById = new Map(people.map(({ id, name }) => [id, name]));
	return messages.map((message, position) => ({
		id: message.id,
		takenAt: message.takenAt,
		lineCode: lineCodeOf(rows[position]),
		kind: message.kind,
		who: whoRang(message),
		askedFor: message.askedFor,
		callbackNumber: message.callbackNumber,
		message: message.message,
		isUrgent: message.isUrgent,
		landing: landingWords(message, nameById.get(message.landedFor ?? '') ?? null),
		keptCallId: keptCallIds.get(message.callId) ?? null
	}));
}

/** The messages callers left on the company's lines, newest first, a page at a time: those taken before the moment given, or the latest. */
export async function readMessagesOfCompany(supabase: SupabaseClient, organisationId: string, takenBefore: string | null): Promise<CompanyMessage[]> {
	let query = supabase.from(callerMessagesTable).select(companyMessageColumns).eq('line.organisation_id', organisationId);
	if (takenBefore !== null) query = query.lt('taken_at', takenBefore);
	const { data, error } = await query.order('taken_at', { ascending: false }).limit(callLogPageSize);
	if (error) throw error;
	return companyMessagesFrom(supabase, organisationId, (data ?? []) as unknown as Row[]);
}

async function readAgentCallIdOf(supabase: SupabaseClient, keptCallId: string): Promise<string | null> {
	const { data, error } = await supabase.from(keptCallsTable).select('agent_call_id').eq('id', keptCallId).maybeSingle();
	if (error) throw error;
	return data === null ? null : String(data.agent_call_id);
}

/** The messages taken on one of the company's kept calls, in the order they were given. */
export async function readMessagesOfKeptCall(supabase: SupabaseClient, organisationId: string, keptCallId: string): Promise<CompanyMessage[]> {
	const agentCallId = await readAgentCallIdOf(supabase, keptCallId);
	if (agentCallId === null) return [];
	const { data, error } = await supabase
		.from(callerMessagesTable)
		.select(companyMessageColumns)
		.eq('line.organisation_id', organisationId)
		.eq('agent_call_id', agentCallId)
		.order('taken_at');
	if (error) throw error;
	return companyMessagesFrom(supabase, organisationId, (data ?? []) as unknown as Row[]);
}
