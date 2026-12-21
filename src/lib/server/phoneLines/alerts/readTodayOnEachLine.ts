import type { SupabaseClient } from '@supabase/supabase-js';
import type { ArchivedCall } from '$lib/data/phoneLines/archivedCall';
import type { LineDay } from '$lib/data/phoneLines/alerts/callAlertPlan';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { momentOnUkClock, ukClockAt } from '$lib/data/ukClock';
import { parsePhoneLineRecord, phoneLineColumns } from '../phoneLineRecord';

type Row = Record<string, unknown>;

const startOfDay = '00:00';

/** The moment today began on a UK clock. */
export function ukDayStart(now: Date): Date {
	return momentOnUkClock({ date: ukClockAt(now).date, time: startOfDay }) ?? now;
}

async function rowsOf(query: PromiseLike<{ data: unknown[] | null; error: unknown }>): Promise<Row[]> {
	const { data, error } = await query;
	if (error) throw error;
	return (data ?? []) as Row[];
}

function textOrNull(value: unknown): string | null {
	return typeof value === 'string' ? value : null;
}

function agentCallOf(row: Row, line: PhoneLine): ArchivedCall {
	const startedAt = String(row.started_at);
	const timing = { startedAt, endedAt: textOrNull(row.ended_at), endedReason: textOrNull(row.ended_reason) };
	return { id: String(row.id), lineCode: line.lineCode, lineName: line.name, caller: null, ...timing, summary: '' };
}

function lineDayOf(line: PhoneLine, agentRows: Row[], ybtCallLines: string[], alertRows: Row[]): LineDay {
	const agentCallsToday = agentRows.filter((row) => row.phone_line_id === line.id).map((row) => agentCallOf(row, line));
	const answeredThroughYbt = ybtCallLines.filter((lineId) => lineId === line.id).length;
	const ownAlerts = alertRows.filter((row) => row.phone_line_id === line.id);
	const { ringing } = line;
	return {
		lineId: line.id,
		organisationId: line.organisationId,
		lineCode: line.lineCode,
		lineName: line.name,
		companyName: line.companyName,
		mailbox: line.mailbox,
		closesAt: ringing.closesAt,
		closures: line.closures,
		callsToday: agentCallsToday.length + answeredThroughYbt,
		agentCallsToday,
		alertedCallIds: ownAlerts.map((row) => textOrNull(row.call_id)).filter((id): id is string => id !== null),
		isQuietDayAlerted: ownAlerts.some((row) => row.quiet_day !== null)
	};
}

/** Every line as the alerts read it today: the calls the voice agent and the team took on it, and what it was already told. */
export async function readTodayOnEachLine(service: SupabaseClient, now: Date): Promise<LineDay[]> {
	const since = ukDayStart(now).toISOString();
	const [lineRows, agentRows, ybtRows, alertRows] = await Promise.all([
		rowsOf(service.from('phone_lines').select(phoneLineColumns)),
		rowsOf(service.from('phone_line_agent_calls').select('id, phone_line_id, started_at, ended_at, ended_reason').gte('started_at', since)),
		rowsOf(service.from('phone_line_calls').select('phone_line_id').gte('started_at', since)),
		rowsOf(service.from('phone_line_call_alerts').select('phone_line_id, call_id, quiet_day').gte('alerted_at', since))
	]);
	const ybtCallLines = ybtRows.map((row) => String(row.phone_line_id));
	return lineRows.map(parsePhoneLineRecord).map((line) => lineDayOf(line, agentRows, ybtCallLines, alertRows));
}
