import type { SupabaseClient } from '@supabase/supabase-js';
import { AgentSettings } from '$lib/data/phoneLines/agentPush';
import { agentPushRefusals } from '$lib/data/phoneLines/agentPushRefusals';
import { validateAgentLineCode } from '$lib/data/phoneLines/agentPushRules';
import { phoneLineRefusals } from '$lib/data/phoneLines/phoneLineRefusals';
import { findAgentLine, recordGreetingKnownOnAgent } from './agentLine';
import { readAgentSetting } from './voiceAgentAssistant';

/** What the line's agent was read to hold. */
export type AgentGreetingRead = { lineCode: string; liveGreeting: string | null; isSameAsLine: boolean };

/**
 * Reads the greeting the line's agent holds now and records it as what YBT knows, as jewel-telephony's pull did. The
 * line's own greeting in YBT is left as it is, so a push asked for afterwards replaces the agent's on purpose.
 */
export async function readAgentGreeting(supabase: SupabaseClient, given: Record<string, string>): Promise<AgentGreetingRead | string> {
	const named = validateAgentLineCode(given);
	if (typeof named === 'string') return named;
	const line = await findAgentLine(supabase, named.lineCode);
	if (line === null) return phoneLineRefusals.lineNotHeld;
	if (line.assistantId === null) return agentPushRefusals.agentNotHeld;
	const reading = await readAgentSetting(line.assistantId, AgentSettings.greeting);
	if ('failure' in reading) return reading.failure;
	await recordGreetingKnownOnAgent(supabase, line.id, reading.liveValue);
	return { lineCode: line.lineCode, liveGreeting: reading.liveValue, isSameAsLine: reading.liveValue === line.greeting };
}
