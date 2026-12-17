import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { voiceAgentKey } from './telephonySecrets';

const voiceAgentCallAddress = 'https://api.vapi.ai/call';
const handoverDeadlineMilliseconds = 8000;
const unknownCaller = 'unknown';

/** Whether the agent opens with the line's missed-call greeting, or with its own greeting as it does out of hours. */
export const AgentOpenings = { missedCall: 'missed_call', ownGreeting: 'own_greeting' } as const;

export type AgentOpening = (typeof AgentOpenings)[keyof typeof AgentOpenings];

type HandoverAnswer = { phoneCallProviderDetails?: { twiml?: unknown } };

function handoverRequest(line: PhoneLine, caller: string, opening: AgentOpening): Record<string, unknown> {
	const { ringing } = line;
	const request: Record<string, unknown> = {
		phoneNumberId: ringing.voiceAgentNumberId,
		assistantId: ringing.voiceAgentAssistantId,
		phoneCallProviderBypassEnabled: true
	};
	if (caller !== unknownCaller) request.customer = { number: caller };
	if (opening === AgentOpenings.missedCall) request.assistantOverrides = { firstMessage: ringing.missedCallGreeting };
	return request;
}

/**
 * Asks the voice agent to take a call already in progress, and gives back the script that connects the caller to
 * it, or null when the agent's key or the line's agent ids are not held or the agent does not answer in time.
 */
export async function voiceAgentScript(line: PhoneLine, caller: string, opening: AgentOpening): Promise<string | null> {
	const key = voiceAgentKey();
	const { ringing } = line;
	const isAgentHeld = ringing.voiceAgentNumberId !== null && ringing.voiceAgentAssistantId !== null;
	if (key === null || !isAgentHeld) return null;
	const response = await fetch(voiceAgentCallAddress, {
		method: 'POST',
		headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
		body: JSON.stringify(handoverRequest(line, caller, opening)),
		signal: AbortSignal.timeout(handoverDeadlineMilliseconds)
	}).catch(() => null);
	if (response === null || !response.ok) return null;
	const answer = (await response.json()) as HandoverAnswer;
	const details = answer.phoneCallProviderDetails ?? {};
	return typeof details.twiml === 'string' ? details.twiml : null;
}
