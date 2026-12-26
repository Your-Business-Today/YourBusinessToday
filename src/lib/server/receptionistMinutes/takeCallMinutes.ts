import type { SupabaseClient } from '@supabase/supabase-js';
import type { CallReport } from '$lib/data/phoneLines/callReport';
import { findPhoneLineByNumber } from '$lib/server/phoneLines/calls/findPhoneLineByNumber';
import { isWaitingOnMigration } from '$lib/server/schema/migrationWaits';

const takeStep = 'take_receptionist_call_minutes';

const noSeconds = 0;

/** A finished call whose minutes are taken: the company it was answered for, the voice agent's own id for it and its length. */
export type FinishedCall = { organisationId: string; callId: string; callSeconds: number };

/**
 * Takes a finished call's minutes from its company, rounded up to whole minutes and never more than it holds, and
 * answers how many were taken, or null when migration 0508 has not run. A call reported twice is taken once.
 */
export async function takeMinutesOfCall(service: SupabaseClient, call: FinishedCall): Promise<number | null> {
	const inputs = { target_organisation_id: call.organisationId, target_agent_call_id: call.callId, target_call_seconds: call.callSeconds };
	const { data, error } = await service.rpc(takeStep, inputs);
	if (await isWaitingOnMigration(error, 'takeCallMinutes')) return null;
	if (error !== null) throw error;
	return Number(data);
}

/** Takes the minutes of a call Ellie took from the company of the line called, or answers null when no line holds the number. */
export async function takeCallMinutes(service: SupabaseClient, report: CallReport): Promise<number | null> {
	const line = await findPhoneLineByNumber(service, report.lineNumber);
	if (line === null || report.callId === '') return null;
	const callSeconds = Math.round(report.durationSeconds ?? noSeconds);
	return takeMinutesOfCall(service, { organisationId: line.organisationId, callId: report.callId, callSeconds });
}
