import { madeUpOrganisationId } from './madeUpStaffMember';
import { deadlinesHolding } from './madeUpDeadlines';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

export const madeUpCallId = '59595959-5959-4959-8959-000000000001';
export const madeUpCallSummary = 'A tenant at 4 Quay Street reported a leak under the kitchen sink and asked for a plumber today.';

const line = { line_code: '2041', name: 'Harbour Lane Reception 2041', organisation_id: madeUpOrganisationId };

const madeUpCalls: MadeUpRow[] = [
	{
		id: madeUpCallId,
		caller: '+447700900901',
		started_at: '2026-12-15T09:42:00Z',
		ended_at: '2026-12-15T09:45:04Z',
		ended_reason: 'customer-ended-call',
		summary: madeUpCallSummary,
		details: { urgency: 'urgent', property: '4 Quay Street' },
		transcript: 'Ellie: Hello, you are through to Harbour Lane, Ellie speaking.\nCaller: There is a leak under my kitchen sink.',
		line
	}
];

const madeUpGaps: MadeUpRow[] = [
	{ gap_from: '2026-11-20T05:47:00Z', gap_to: '2026-12-04T05:57:00Z', reason: 'The voice agent keeps only 14 days of calls, and none was fetched in time' }
];

/** The made-up company's call log: one call Ellie took on its line, and a stretch that could not be fetched. */
export function callLogHolding(): MadeUpData {
	return deadlinesHolding({ phone_line_agent_calls: madeUpCalls, phone_line_call_gaps: madeUpGaps });
}

