import type { SupabaseClient } from '@supabase/supabase-js';
import { AgentSettings } from '$lib/data/phoneLines/agentPush';
import { agentPushRefusals } from '$lib/data/phoneLines/agentPushRefusals';
import { hasGreetingToPush, validateAgentLineCode } from '$lib/data/phoneLines/agentPushRules';
import { phoneLineRefusals } from '$lib/data/phoneLines/phoneLineRefusals';
import { findAgentLine } from './agentLine';

const uniqueViolation = '23505';

/** What was asked to be pushed: the line, and the greeting its agent is to hold once the push is approved. */
export type AgentPushAsked = { lineCode: string; newValue: string };

/**
 * Asks for the line's greeting to be pushed to its voice agent. Nothing reaches the agent until an administrator
 * approves it; the push keeps what the agent was last known to hold, so a change made elsewhere meanwhile is refused.
 */
export async function askAgentPush(supabase: SupabaseClient, given: Record<string, string>, askedBy: string): Promise<AgentPushAsked | string> {
	const named = validateAgentLineCode(given);
	if (typeof named === 'string') return named;
	const line = await findAgentLine(supabase, named.lineCode);
	if (line === null) return phoneLineRefusals.lineNotHeld;
	if (line.assistantId === null) return agentPushRefusals.agentNotHeld;
	if (!hasGreetingToPush(line)) return agentPushRefusals.nothingToPush;
	const row = {
		phone_line_id: line.id,
		setting: AgentSettings.greeting,
		known_value: line.greetingKnownOnAgent,
		new_value: line.greeting,
		asked_by: askedBy
	};
	const { error } = await supabase.from('phone_line_agent_pushes').insert(row);
	if (error?.code === uniqueViolation) return agentPushRefusals.alreadyWaiting;
	if (error) throw error;
	return { lineCode: line.lineCode, newValue: line.greeting };
}
