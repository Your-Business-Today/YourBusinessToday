import { phoneLineLimits, phoneLinePatterns } from '../phoneLineLimits';

const transcriptionReport = 'post_call_transcription';

/** A finished call as ElevenLabs reports it: the agent that took it, the call's own id and how long it lasted. */
export type ReceptionistCallReport = { agentId: string; callId: string; callSeconds: number };

type Fields = Record<string, unknown>;

function fieldsOf(value: unknown): Fields {
	return typeof value === 'object' && value !== null ? (value as Fields) : {};
}

function isAgentsId(value: unknown): value is string {
	return typeof value === 'string' && value.length <= phoneLineLimits.longestVoiceAgentId && phoneLinePatterns.voiceAgentId.test(value);
}

function isLength(value: unknown): value is number {
	return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

/** Whether the webhook is the report of a finished call, rather than one of the others ElevenLabs can send. */
export function isFinishedCallReport(event: unknown): boolean {
	return fieldsOf(event).type === transcriptionReport;
}

/** The finished call in a report, or null when its ids or its length do not fit. */
export function parseReceptionistCallReport(event: unknown): ReceptionistCallReport | null {
	const report = fieldsOf(fieldsOf(event).data);
	const { agent_id: agentId, conversation_id: callId } = report;
	const { call_duration_secs: callSeconds } = fieldsOf(report.metadata);
	const doesFit = isAgentsId(agentId) && isAgentsId(callId) && isLength(callSeconds);
	return doesFit ? { agentId, callId, callSeconds: Math.round(callSeconds) } : null;
}
