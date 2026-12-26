import type { SupabaseClient } from '@supabase/supabase-js';
import { forwardedCall } from '$lib/data/phoneLines/callReportWords';
import { callDetailsFrom, detailsOfPassedCall } from '$lib/data/phoneLines/receptionist/callerMessageDetails';
import { personRungOn } from '$lib/data/phoneLines/receptionist/passOn';
import type { ReceptionistCallReport } from '$lib/data/phoneLines/receptionist/receptionistCallReport';
import type { CallerMessage } from '$lib/data/phoneLines/receptionist/callerMessage';
import { overLimit, type AgentCallRow } from '$lib/server/phoneLines/archive/agentCallRow';
import { keepCalls } from '$lib/server/phoneLines/archive/archiveAgentCalls';
import { recordOwnError } from '$lib/server/projectErrors/ownErrorLog';
import { readMessagesOfCall } from './messages/callerMessageRecord';
import { landOrRecordFailure } from './messages/landCallerMessage';
import { findAgentCallPassOn } from './passOns/passOnRecord';
import type { HeldReceptionist } from './receptionistRecord';

const millisecondsInASecond = 1000;
const noStart = 'it came without its start';

function endOf(startedAt: string, callSeconds: number): string {
	return new Date(Date.parse(startedAt) + callSeconds * millisecondsInASecond).toISOString();
}

function rowOf(lineId: string, report: ReceptionistCallReport, details: Record<string, string>): AgentCallRow | string {
	const { callId, startedAt, callSeconds, caller, endedReason, summary, transcript } = report;
	if (startedAt === null) return noStart;
	const row = {
		phone_line_id: lineId,
		agent_call_id: callId,
		caller,
		started_at: startedAt,
		ended_at: endOf(startedAt, callSeconds),
		ended_reason: endedReason,
		summary,
		details,
		transcript
	};
	return overLimit(row) ?? row;
}

async function keepOrRecordRefusal(service: SupabaseClient, callId: string, row: AgentCallRow | string): Promise<void> {
	if (typeof row !== 'string') return keepCalls(service, [row]);
	await recordOwnError(`Receptionist call ${callId} was not kept: ${row}`, 'keepReceptionistCall');
}

async function rowOfCall(service: SupabaseClient, lineId: string, report: ReceptionistCallReport, messages: CallerMessage[]): Promise<AgentCallRow | string> {
	const passOn = await findAgentCallPassOn(service, report.callId);
	const personRung = personRungOn(passOn);
	const details = callDetailsFrom(messages);
	if (personRung === null) return rowOf(lineId, report, details);
	return rowOf(lineId, { ...report, endedReason: forwardedCall }, detailsOfPassedCall(details, personRung));
}

/**
 * Keeps a finished call in its company's call log with its transcript, once however often it is reported, and lands any
 * of its messages that did not land while the caller was on the line. A call that does not fit is refused, never cut.
 */
export async function keepReceptionistCall(service: SupabaseClient, receptionist: HeldReceptionist, report: ReceptionistCallReport): Promise<void> {
	const { lineId } = receptionist;
	const messages = await readMessagesOfCall(service, lineId, report.callId);
	await keepOrRecordRefusal(service, report.callId, await rowOfCall(service, lineId, report, messages));
	for (const message of messages) await landOrRecordFailure(service, receptionist, message);
}
