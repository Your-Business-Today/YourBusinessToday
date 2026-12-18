import type { SupabaseClient } from '@supabase/supabase-js';
import type { AgentPush, AgentPushOutcome, AgentSetting } from '$lib/data/phoneLines/agentPush';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

const pushColumns = 'id, setting, known_value, new_value, asked_at, outcome, note, decided_at, line:phone_lines(line_code, name)';
const latestPushCount = 20;

type Row = Record<string, unknown>;

function textOrNothing(value: unknown): string | null {
	return typeof value === 'string' ? value : null;
}

function parseAgentPush(row: Row): AgentPush {
	const line = (row.line ?? {}) as Row;
	return {
		id: String(row.id),
		lineCode: String(line.line_code ?? ''),
		lineName: String(line.name ?? ''),
		setting: String(row.setting) as AgentSetting,
		knownValue: textOrNothing(row.known_value),
		newValue: String(row.new_value),
		askedAt: String(row.asked_at),
		outcome: textOrNothing(row.outcome) as AgentPushOutcome | null,
		note: textOrNothing(row.note),
		decidedAt: textOrNothing(row.decided_at)
	};
}

/** The latest pushes to the lines' voice agents, those waiting for approval first; none before 0505 has run. */
export async function readAgentPushes(supabase: SupabaseClient): Promise<AgentPush[]> {
	const { data, error } = await supabase.from('phone_line_agent_pushes').select(pushColumns).order('asked_at', { ascending: false }).limit(latestPushCount);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	const pushes = ((data ?? []) as Row[]).map(parseAgentPush);
	const waiting = pushes.filter((push) => push.outcome === null);
	return [...waiting, ...pushes.filter((push) => push.outcome !== null)];
}
