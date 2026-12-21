import { momentOnUkClock, ukToday } from '$lib/data/ukClock';
import { madeUpOrganisationId } from './madeUpStaffMember';
import { deadlinesHolding } from './madeUpDeadlines';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

export const madeUpFailureKind = 'silence-timed-out';

const line = { line_code: '2041', name: 'Harbour Lane Reception 2041', organisation_id: madeUpOrganisationId };
const millisecondsInAMinute = 60_000;

function todaysCall(id: string, endedReason: string, minutesLong: number): MadeUpRow {
	const morning = momentOnUkClock({ date: ukToday(), time: '00:05' }) ?? new Date();
	const endedAt = new Date(morning.getTime() + minutesLong * millisecondsInAMinute).toISOString();
	const transcript = 'AI: Hello, you are through to Harbour Lane, Ellie speaking.';
	return { id, caller: '+447700900903', started_at: morning.toISOString(), ended_at: endedAt, ended_reason: endedReason, summary: '', details: {}, transcript, line };
}

/** The made-up company with one call taken as designed and one that failed today. */
export function callFailuresHolding(): MadeUpData {
	const calls = [todaysCall('59595959-5959-4959-8959-000000000021', 'customer-ended-call', 2), todaysCall('59595959-5959-4959-8959-000000000022', madeUpFailureKind, 1)];
	return deadlinesHolding({ phone_line_agent_calls: calls, phone_line_call_gaps: [] });
}

/** The made-up company with no call kept. */
export function noCallFailuresHolding(): MadeUpData {
	return deadlinesHolding({ phone_line_agent_calls: [], phone_line_call_gaps: [] });
}
