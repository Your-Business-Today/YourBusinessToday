import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { phoneLineLimits, phoneLinePatterns } from '$lib/data/phoneLines/phoneLineLimits';
import { receptionistAgentFor } from '$lib/data/phoneLines/receptionist/receptionistAgent';
import { receptionistRefusals } from '$lib/data/phoneLines/receptionist/receptionistRefusals';
import { receptionistSearchAddress } from '../calls/callAddresses';
import { askElevenLabs, HttpMethods } from './elevenLabs';

const agentsPath = '/agents';
const deadlineMilliseconds = 15000;

function agentIdIn(text: string): string | null {
	const answer = JSON.parse(text) as { agent_id?: unknown };
	const agentId = String(answer.agent_id ?? '');
	const fits = agentId.length <= phoneLineLimits.longestVoiceAgentId && phoneLinePatterns.voiceAgentId.test(agentId);
	return fits ? agentId : null;
}

async function makeAgent(agent: Record<string, unknown>): Promise<{ agentId: string } | string> {
	const answer = await askElevenLabs({ method: HttpMethods.post, path: `${agentsPath}/create`, body: agent, deadlineMilliseconds });
	if ('failure' in answer) return answer.failure;
	const agentId = agentIdIn(answer.text);
	return agentId === null ? receptionistRefusals.agentNotNamed : { agentId };
}

/**
 * Brings the line's agent on ElevenLabs level with its rows, making one when the line has none or ElevenLabs no longer
 * holds it, and answers its id, or the sentence saying why it could not.
 */
export async function keepReceptionistAgent(line: PhoneLine, heldAgentId: string | null, origin: string): Promise<{ agentId: string } | string> {
	const agent = receptionistAgentFor(line, receptionistSearchAddress(origin, line.id));
	if (heldAgentId === null) return makeAgent(agent);
	const path = `${agentsPath}/${encodeURIComponent(heldAgentId)}`;
	const answer = await askElevenLabs({ method: HttpMethods.patch, path, body: agent, deadlineMilliseconds });
	if (!('failure' in answer)) return { agentId: heldAgentId };
	return answer.isGone ? makeAgent(agent) : answer.failure;
}
