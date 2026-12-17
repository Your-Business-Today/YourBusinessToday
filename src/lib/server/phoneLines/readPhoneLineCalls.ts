import type { SupabaseClient } from '@supabase/supabase-js';
import type { CallWay } from '$lib/data/phoneLines/callWay';
import type { CallOutcome, PhoneLineCall } from '$lib/data/phoneLines/phoneLineCall';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

type Row = Record<string, unknown>;

const callColumns = 'id, caller, way, outcome, answered_by, answered_seconds, started_at, line:phone_lines(line_code)';

/** How many of the latest calls the page and the connector show. */
export const latestCallCount = 50;

function lineCodeOf(line: unknown): string {
	const held = (line ?? {}) as Row;
	return String(held.line_code ?? '');
}

export function parsePhoneLineCall(row: Row): PhoneLineCall {
	return {
		id: String(row.id),
		lineCode: lineCodeOf(row.line),
		caller: String(row.caller),
		way: row.way as CallWay,
		outcome: (row.outcome ?? null) as CallOutcome | null,
		answeredBy: typeof row.answered_by === 'string' ? row.answered_by : null,
		answeredSeconds: typeof row.answered_seconds === 'number' ? row.answered_seconds : null,
		startedAt: String(row.started_at)
	};
}

/** The latest calls that reached the lines through YBT, newest first; none before 0497 has run. */
export async function readPhoneLineCalls(supabase: SupabaseClient): Promise<PhoneLineCall[]> {
	const { data, error } = await supabase
		.from('phone_line_calls')
		.select(callColumns)
		.order('started_at', { ascending: false })
		.limit(latestCallCount);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	const rows: unknown[] = data ?? [];
	return rows.map((row) => parsePhoneLineCall(row as Row));
}
