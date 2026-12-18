import type { SupabaseClient } from '@supabase/supabase-js';
import { AgentPushOutcomes } from '$lib/data/phoneLines/agentPush';
import { agentPushRefusals } from '$lib/data/phoneLines/agentPushRefusals';
import { agentPushStep, AgentPushSteps, validateAgentPushId } from '$lib/data/phoneLines/agentPushRules';
import { findAgentLine, recordGreetingKnownOnAgent, type AgentLine } from './agentLine';
import { readAgentSetting, sendAgentSetting } from './voiceAgentAssistant';
import { findAgentPush, settleAgentPush, type AgentPushSettled, type WaitingAgentPush } from './waitingAgentPush';

function driftNote(liveValue: string | null): string {
	const live = liveValue === null ? 'no greeting' : `"${liveValue}"`;
	return `Ellie's greeting was changed outside YBT and now is ${live}, so nothing was sent. Read her live greeting into YBT, then ask again if YBT's should still replace it.`;
}

async function pushToTheAgent(push: WaitingAgentPush, line: AgentLine & { assistantId: string }) {
	const reading = await readAgentSetting(line.assistantId, push.setting);
	if ('failure' in reading) return { outcome: AgentPushOutcomes.failed, note: reading.failure };
	const step = agentPushStep(push, reading.liveValue);
	if (step === AgentPushSteps.refusedDrift) return { outcome: AgentPushOutcomes.refusedDrift, note: driftNote(reading.liveValue) };
	if (step === AgentPushSteps.alreadyLive) return { outcome: AgentPushOutcomes.alreadyLive, note: null };
	const failure = await sendAgentSetting(line.assistantId, push.setting, push.newValue);
	if (failure !== null) return { outcome: AgentPushOutcomes.failed, note: failure };
	return { outcome: AgentPushOutcomes.pushed, note: null };
}

/**
 * Approves a waiting push: reads what the agent holds now, sends only the changed setting when it still holds what
 * YBT last knew, and refuses it, sending nothing, when it was changed elsewhere. Nothing is created or deleted.
 */
export async function approveAgentPush(supabase: SupabaseClient, given: Record<string, string>, decidedBy: string): Promise<AgentPushSettled | string> {
	const named = validateAgentPushId(given);
	if (typeof named === 'string') return named;
	const push = await findAgentPush(supabase, named.pushId);
	if (push === null) return agentPushRefusals.pushNotKnown;
	if (push.isDecided) return agentPushRefusals.alreadyDecided;
	const line = await findAgentLine(supabase, push.lineCode);
	if (line === null || line.assistantId === null) return agentPushRefusals.agentNotHeld;
	if (line.greeting !== push.newValue) return agentPushRefusals.greetingChangedSince;
	const settled = await pushToTheAgent(push, { ...line, assistantId: line.assistantId });
	const isLiveNow = settled.outcome === AgentPushOutcomes.pushed || settled.outcome === AgentPushOutcomes.alreadyLive;
	if (isLiveNow) await recordGreetingKnownOnAgent(supabase, line.id, push.newValue);
	return settleAgentPush(supabase, push, settled, decidedBy);
}
