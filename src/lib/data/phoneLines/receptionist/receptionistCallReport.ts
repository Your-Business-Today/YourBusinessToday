import { phoneLineLimits, phoneLinePatterns } from '../phoneLineLimits';
import { receptionistVariables } from './receptionistInstructions';
import { hasEndedTheCall, transcriptText } from './receptionistTranscript';

const millisecondsInASecond = 1000;
const failedStatus = 'failed';
const transcriptionReport = 'post_call_transcription';

/** How a receptionist's call ended, in the words the call log keeps Ellie's endings in. */
export const receptionistEndings = {
	failed: 'receptionist-failed',
	receptionistEnded: 'assistant-ended-call',
	callerEnded: 'customer-ended-call'
} as const;

/** A finished call as ElevenLabs reports it: the agent that took it, the call's own id and length, and what was said on it. */
export type ReceptionistCallReport = {
	agentId: string;
	callId: string;
	callSeconds: number;
	startedAt: string | null;
	caller: string | null;
	endedReason: string;
	summary: string;
	transcript: string;
};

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

function startOf(startSeconds: unknown): string | null {
	return isLength(startSeconds) ? new Date(startSeconds * millisecondsInASecond).toISOString() : null;
}

/** The number YBT gave the call when it handed it over, or null when the caller withheld it. */
function callerOf(report: Fields): string | null {
	const { dynamic_variables: variables } = fieldsOf(report.conversation_initiation_client_data);
	const { [receptionistVariables.callerNumber]: number } = fieldsOf(variables);
	return typeof number === 'string' && phoneLinePatterns.internationalNumber.test(number) ? number : null;
}

function endingOf(report: Fields): string {
	if (report.status === failedStatus) return receptionistEndings.failed;
	return hasEndedTheCall(report.transcript) ? receptionistEndings.receptionistEnded : receptionistEndings.callerEnded;
}

function summaryOf(report: Fields): string {
	const { transcript_summary: summary } = fieldsOf(report.analysis);
	return typeof summary === 'string' ? summary : '';
}

/** Whether the webhook is the report of a finished call, rather than one of the others ElevenLabs can send. */
export function isFinishedCallReport(event: unknown): boolean {
	return fieldsOf(event).type === transcriptionReport;
}

/** The finished call in a report, or null when its ids or its length do not fit. */
export function parseReceptionistCallReport(event: unknown): ReceptionistCallReport | null {
	const report = fieldsOf(fieldsOf(event).data);
	const { agent_id: agentId, conversation_id: callId } = report;
	const { call_duration_secs: callSeconds, start_time_unix_secs: startSeconds } = fieldsOf(report.metadata);
	const doesFit = isAgentsId(agentId) && isAgentsId(callId) && isLength(callSeconds);
	if (!doesFit) return null;
	return {
		agentId,
		callId,
		callSeconds: Math.round(callSeconds),
		startedAt: startOf(startSeconds),
		caller: callerOf(report),
		endedReason: endingOf(report),
		summary: summaryOf(report),
		transcript: transcriptText(report.transcript)
	};
}
