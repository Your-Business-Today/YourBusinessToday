import { madeUpOrganisationId } from './madeUpStaffMember';
import { deadlinesHolding } from './madeUpDeadlines';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

export const madeUpCallId = '59595959-5959-4959-8959-000000000001';
export const madeUpMessageWords = 'Please have Dan ring me about the leak at 4 Quay Street.';
export const madeUpCallSummary = 'A tenant at 4 Quay Street reported a leak under the kitchen sink and asked for a plumber today.';

const madeUpAgentCallId = 'made-up-call-1';

const line = { line_code: '2041', name: 'Harbour Lane Reception 2041', organisation_id: madeUpOrganisationId };

const madeUpCalls: MadeUpRow[] = [
	{
		id: madeUpCallId,
		agent_call_id: madeUpAgentCallId,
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

const madeUpMessages: MadeUpRow[] = [
	{
		id: '59595959-5959-4959-8959-000000000021',
		phone_line_id: '59595959-5959-4959-8959-000000000031',
		agent_call_id: madeUpAgentCallId,
		kind: 'message',
		asked_for: 'Dan Hughes',
		caller_name: 'Tom Reed',
		caller_company: '',
		callback_number: '+447700900901',
		message: madeUpMessageWords,
		is_urgent: true,
		taken_at: '2026-12-15T09:44:00Z',
		landed_at: null,
		landed_for: null,
		todo_id: null,
		client_id: null,
		task_id: null,
		line
	}
];

const madeUpPassOns: MadeUpRow[] = [{ agent_call_id: madeUpAgentCallId, person_name: 'Dan Hughes', outcome: 'answered', answered_seconds: 94 }];

const madeUpGaps: MadeUpRow[] = [
	{ gap_from: '2026-11-20T05:47:00Z', gap_to: '2026-12-04T05:57:00Z', reason: 'The voice agent keeps only 14 days of calls, and none was fetched in time' }
];

/** The made-up company's call log: one call taken on its line, the message left on it, who it was put through to, and a stretch that could not be fetched. */
export function callLogHolding(): MadeUpData {
	return deadlinesHolding({ phone_line_agent_calls: madeUpCalls, phone_line_call_gaps: madeUpGaps, phone_line_messages: madeUpMessages, phone_line_pass_ons: madeUpPassOns });
}

/** The made-up company with no message left on its line. */
export function noMessagesHolding(): MadeUpData {
	return deadlinesHolding({ phone_line_agent_calls: madeUpCalls, phone_line_messages: [] });
}

