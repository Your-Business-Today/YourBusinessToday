import { lastFullWeek } from '$lib/data/phoneLines/reviewWeek';
import { ukToday } from '$lib/data/ukClock';
import { madeUpOrganisationId } from './madeUpStaffMember';
import { deadlinesHolding } from './madeUpDeadlines';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

export const madeUpUrgentSummary = 'A tenant at 9 Mill Row said water is coming through the ceiling and asked for someone today.';
export const madeUpCallBackSummary = 'Priya from Northgate Lettings asked for a quote to repaint the stairwell at 12 Dock Road.';
export const madeUpSalesSummary = 'Sales call from Brightline Energy offering a business energy comparison.';

const line = { line_code: '2041', name: 'Harbour Lane Reception 2041', organisation_id: madeUpOrganisationId };
const millisecondsInAnHour = 3_600_000;
const greeting = 'AI: Hello, you are through to Harbour Lane, Ellie speaking.';
const spoke = `${greeting}\nUser: Hello, I would like to leave a message please.`;

function weekCall(id: string, hoursIntoWeek: number, summary: string, details: Record<string, unknown>, transcript = spoke): MadeUpRow {
	const weekStart = Date.parse(lastFullWeek(ukToday()).from);
	const startedAt = new Date(weekStart + hoursIntoWeek * millisecondsInAnHour).toISOString();
	return { id, caller: '+447700900902', started_at: startedAt, ended_at: null, ended_reason: 'customer-ended-call', summary, details, transcript, line };
}

function weekCalls(): MadeUpRow[] {
	const callBackDetails = { caller_name: 'Priya', caller_company: 'Northgate Lettings', action_needed: 'Send a quote', asked_for: 'Dan Hughes' };
	return [
		weekCall('59595959-5959-4959-8959-000000000011', 9, madeUpUrgentSummary, { caller_name: 'Tom', urgent: 'yes', asked_for: 'Dan Hughes' }),
		weekCall('59595959-5959-4959-8959-000000000012', 34, madeUpCallBackSummary, callBackDetails),
		weekCall('59595959-5959-4959-8959-000000000013', 58, madeUpSalesSummary, { caller_company: 'Brightline Energy', call_type: 'sales call' }),
		weekCall('59595959-5959-4959-8959-000000000014', 80, '', {}, greeting)
	];
}

/** The made-up company's last full week of calls: one urgent, one waiting on a call back, a sales call and a silent hang-up. */
export function callWeekHolding(): MadeUpData {
	return deadlinesHolding({ phone_line_agent_calls: weekCalls(), phone_line_call_gaps: [] });
}

/** The made-up company with no call kept in its last full week. */
export function quietCallWeekHolding(): MadeUpData {
	return deadlinesHolding({ phone_line_agent_calls: [], phone_line_call_gaps: [] });
}
