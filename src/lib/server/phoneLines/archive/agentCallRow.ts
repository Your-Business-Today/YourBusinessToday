import { archivedCallLimits } from '$lib/data/phoneLines/archivedCall';

type Held = Record<string, unknown>;

/** A call as the voice agent's call list gives it: only the parts the archive keeps are read. */
export type AgentCall = Held & { id?: unknown; phoneNumberId?: unknown };

/** The row phone_line_agent_calls keeps for one call, or why the call was refused. */
export type AgentCallRow = {
	phone_line_id: string;
	agent_call_id: string;
	caller: string | null;
	started_at: string;
	ended_at: string | null;
	ended_reason: string | null;
	summary: string;
	details: Held;
	transcript: string;
};

function textOrNull(value: unknown): string | null {
	return typeof value === 'string' && value.length > 0 ? value : null;
}

function heldPart(value: unknown): Held {
	return typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Held) : {};
}

function transcriptOf(call: AgentCall): string {
	const artifact = heldPart(call.artifact);
	return textOrNull(artifact.transcript) ?? textOrNull(call.transcript) ?? '';
}

/** The column a call does not fit, in words, or null when it fits them all. */
export function overLimit(row: AgentCallRow): string | null {
	const { agent_call_id: callId, summary, transcript } = row;
	const caller = row.caller ?? '';
	const endedReason = row.ended_reason ?? '';
	if (callId.length > archivedCallLimits.longestAgentCallId) return `its id is over ${archivedCallLimits.longestAgentCallId} characters`;
	if (caller.length > archivedCallLimits.longestCaller) return `its caller is over ${archivedCallLimits.longestCaller} characters`;
	if (endedReason.length > archivedCallLimits.longestEndedReason) return `its ending is over ${archivedCallLimits.longestEndedReason} characters`;
	if (summary.length > archivedCallLimits.longestSummary) return `its summary is over ${archivedCallLimits.longestSummary} characters`;
	if (transcript.length > archivedCallLimits.longestTranscript) return `its transcript is over ${archivedCallLimits.longestTranscript} characters`;
	return null;
}

/**
 * The row kept for a call on a held line: when it started (or was made, for a call that never started), how it ended,
 * the agent's summary and call details, and the transcript. A call that does not fit its columns is refused, never cut.
 */
export function agentCallRow(call: AgentCall, phoneLineId: string): AgentCallRow | string {
	const callId = textOrNull(call.id) ?? '';
	const startedAt = textOrNull(call.startedAt) ?? textOrNull(call.createdAt);
	if (callId === '' || startedAt === null) return 'a call came without its id or time';
	const analysis = heldPart(call.analysis);
	const customer = heldPart(call.customer);
	const row = {
		phone_line_id: phoneLineId,
		agent_call_id: callId,
		caller: textOrNull(customer.number),
		started_at: startedAt,
		ended_at: textOrNull(call.endedAt),
		ended_reason: textOrNull(call.endedReason),
		summary: textOrNull(analysis.summary) ?? '',
		details: heldPart(analysis.structuredData),
		transcript: transcriptOf(call)
	};
	const refusal = overLimit(row);
	return refusal === null ? row : `call ${callId}: ${refusal}`;
}
