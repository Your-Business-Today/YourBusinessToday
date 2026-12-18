import type { SupabaseClient } from '@supabase/supabase-js';
import { AgentPushOutcomes } from '$lib/data/phoneLines/agentPush';
import { agentPushRefusals } from '$lib/data/phoneLines/agentPushRefusals';
import { validateAgentPushId } from '$lib/data/phoneLines/agentPushRules';
import { findAgentPush, settleAgentPush, type AgentPushSettled } from './waitingAgentPush';

/** Declines a waiting push: nothing is sent to the agent, and the line's greeting in YBT stays as it is. */
export async function declineAgentPush(supabase: SupabaseClient, given: Record<string, string>, decidedBy: string): Promise<AgentPushSettled | string> {
	const named = validateAgentPushId(given);
	if (typeof named === 'string') return named;
	const push = await findAgentPush(supabase, named.pushId);
	if (push === null) return agentPushRefusals.pushNotKnown;
	if (push.isDecided) return agentPushRefusals.alreadyDecided;
	return settleAgentPush(supabase, push, { outcome: AgentPushOutcomes.declined, note: null }, decidedBy);
}
