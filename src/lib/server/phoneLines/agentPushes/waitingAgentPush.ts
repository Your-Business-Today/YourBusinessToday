import type { SupabaseClient } from '@supabase/supabase-js';
import type { AgentPushOutcome, AgentSetting } from '$lib/data/phoneLines/agentPush';

/** A push waiting for approval, with the line it is for. */
export type WaitingAgentPush = {
	id: string;
	lineCode: string;
	setting: AgentSetting;
	knownValue: string | null;
	newValue: string;
	isDecided: boolean;
};

/** How a push was settled, as the page and the connector say it. */
export type AgentPushSettled = { lineCode: string; outcome: AgentPushOutcome; note: string | null };

const pushColumns = 'id, setting, known_value, new_value, outcome, line:phone_lines(line_code)';

/** The push with that id, or null when none is held. */
export async function findAgentPush(supabase: SupabaseClient, pushId: string): Promise<WaitingAgentPush | null> {
	const { data, error } = await supabase.from('phone_line_agent_pushes').select(pushColumns).eq('id', pushId).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	const row = data as Record<string, unknown>;
	const line = (row.line ?? {}) as Record<string, unknown>;
	return {
		id: String(row.id),
		lineCode: String(line.line_code ?? ''),
		setting: String(row.setting) as AgentSetting,
		knownValue: typeof row.known_value === 'string' ? row.known_value : null,
		newValue: String(row.new_value),
		isDecided: row.outcome !== null
	};
}

/** Settles a waiting push with how it went; one already settled by someone else meanwhile is left as it is. */
export async function settleAgentPush(
	supabase: SupabaseClient,
	push: WaitingAgentPush,
	settled: { outcome: AgentPushOutcome; note: string | null },
	decidedBy: string
): Promise<AgentPushSettled> {
	const decision = { outcome: settled.outcome, note: settled.note, decided_by: decidedBy, decided_at: new Date().toISOString() };
	const { error } = await supabase.from('phone_line_agent_pushes').update(decision).eq('id', push.id).is('outcome', null);
	if (error) throw error;
	return { lineCode: push.lineCode, ...settled };
}
