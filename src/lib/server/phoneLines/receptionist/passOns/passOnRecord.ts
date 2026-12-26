import type { SupabaseClient } from '@supabase/supabase-js';
import type { PassOn, PassOnGiven, PassOnOutcome } from '$lib/data/phoneLines/receptionist/passOn';
import { readAgentCallIdOf } from '$lib/server/phoneLines/archive/readCallArchive';
import { isUniqueViolation } from '$lib/server/schema/uniqueViolation';

export const passOnsTable = 'phone_line_pass_ons';

const passOnColumns = 'person_name, outcome, answered_seconds';

type Row = Record<string, unknown>;

function parsePassOn(row: Row): PassOn {
	return {
		personName: String(row.person_name),
		outcome: typeof row.outcome === 'string' ? (row.outcome as PassOnOutcome) : null,
		answeredSeconds: typeof row.answered_seconds === 'number' ? row.answered_seconds : null
	};
}

/** Keeps that a call is being passed to someone; false when the call was passed on before, for it is passed on once. */
export async function keepPassOn(service: SupabaseClient, lineId: string, given: PassOnGiven): Promise<boolean> {
	const row = { agent_call_id: given.callId, phone_line_id: lineId, call_sid: given.callSid, person_name: given.personName };
	const { error } = await service.from(passOnsTable).insert(row);
	if (isUniqueViolation(error)) return false;
	if (error) throw error;
	return true;
}

/** Notes how passing a call on ended, with how long the person spoke to the caller when they took it. */
export async function recordPassOnOutcome(service: SupabaseClient, callSid: string, outcome: PassOnOutcome, answeredSeconds: number | null): Promise<void> {
	const { error } = await service.from(passOnsTable).update({ outcome, answered_seconds: answeredSeconds }).eq('call_sid', callSid);
	if (error) throw error;
}

async function findPassOnWhere(supabase: SupabaseClient, column: string, value: string): Promise<PassOn | null> {
	const { data, error } = await supabase.from(passOnsTable).select(passOnColumns).eq(column, value).maybeSingle();
	if (error) throw error;
	return data === null ? null : parsePassOn(data as Row);
}

/** Who a call was passed to, by the phone network's id of it, or null when it was not passed on. */
export async function findPhoneCallPassOn(service: SupabaseClient, callSid: string): Promise<PassOn | null> {
	return findPassOnWhere(service, 'call_sid', callSid);
}

/** Who the receptionist passed one of its calls to, by its own id of the call, or null when it passed it to nobody. */
export async function findAgentCallPassOn(supabase: SupabaseClient, agentCallId: string): Promise<PassOn | null> {
	return findPassOnWhere(supabase, 'agent_call_id', agentCallId);
}

/** Who one of the company's kept calls was passed to, or null when it was passed to nobody. */
export async function findKeptCallPassOn(supabase: SupabaseClient, keptCallId: string): Promise<PassOn | null> {
	const agentCallId = await readAgentCallIdOf(supabase, keptCallId);
	return agentCallId === null ? null : findAgentCallPassOn(supabase, agentCallId);
}
