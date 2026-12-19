import type { SupabaseClient } from '@supabase/supabase-js';
import type { CallReport } from '$lib/data/phoneLines/callReport';
import { findPhoneLineByNumber } from '$lib/server/phoneLines/calls/findPhoneLineByNumber';
import { isWaitingOnMigration } from '$lib/server/schema/migrationWaits';

const takeStep = 'take_receptionist_call_minutes';

const noSeconds = 0;

/**
 * Takes a finished call's minutes from the company of the line called, rounded up to whole minutes and never more than
 * it holds, and answers how many were taken, or null when no line holds the number called or migration 0508 has not run. A call reported twice is
 * taken once, by the voice agent's own call id.
 */
export async function takeCallMinutes(service: SupabaseClient, report: CallReport): Promise<number | null> {
	const line = await findPhoneLineByNumber(service, report.lineNumber);
	if (line === null || report.callId === '') return null;
	const callSeconds = Math.round(report.durationSeconds ?? noSeconds);
	const inputs = { target_organisation_id: line.organisationId, target_agent_call_id: report.callId, target_call_seconds: callSeconds };
	const { data, error } = await service.rpc(takeStep, inputs);
	if (await isWaitingOnMigration(error, 'takeCallMinutes')) return null;
	if (error !== null) throw error;
	return Number(data);
}
