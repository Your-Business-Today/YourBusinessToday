import type { SupabaseClient } from '@supabase/supabase-js';

/** A line as a push to its voice agent needs it: its greeting, what its agent was last known to hold, and the agent's id. */
export type AgentLine = {
	id: string;
	lineCode: string;
	greeting: string;
	greetingKnownOnAgent: string | null;
	assistantId: string | null;
};

const agentLineColumns = 'id, line_code, greeting, greeting_known_on_agent, voice_agent_assistant_id';

function textOrNothing(value: unknown): string | null {
	return typeof value === 'string' ? value : null;
}

/** The line held under a line code, as a push needs it, or null when no line is held with it. */
export async function findAgentLine(supabase: SupabaseClient, lineCode: string): Promise<AgentLine | null> {
	const { data, error } = await supabase.from('phone_lines').select(agentLineColumns).eq('line_code', lineCode).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	const row = data as Record<string, unknown>;
	return {
		id: String(row.id),
		lineCode: String(row.line_code),
		greeting: String(row.greeting),
		greetingKnownOnAgent: textOrNothing(row.greeting_known_on_agent),
		assistantId: textOrNothing(row.voice_agent_assistant_id)
	};
}

/** Records what the line's agent is now known to hold, after a push or a reading of it. */
export async function recordGreetingKnownOnAgent(supabase: SupabaseClient, lineId: string, greeting: string | null): Promise<void> {
	const { error } = await supabase.from('phone_lines').update({ greeting_known_on_agent: greeting }).eq('id', lineId);
	if (error) throw error;
}
