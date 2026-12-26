type Fields = Record<string, unknown>;

const endCallToolName = 'end_call';
const speakers: Record<string, string> = { user: 'User', agent: 'Receptionist' };
const lineBreaks = /\s*\n\s*/g;

function turnsIn(transcript: unknown): Fields[] {
	return Array.isArray(transcript) ? transcript.filter((turn) => typeof turn === 'object' && turn !== null) : [];
}

function spokenLine({ role, message }: Fields): string[] {
	const words = typeof message === 'string' ? message.trim().replace(lineBreaks, ' ') : '';
	const speaker = speakers[String(role)];
	return words === '' || speaker === undefined ? [] : [`${speaker}: ${words}`];
}

function toolNamesIn({ tool_calls: toolCalls }: Fields): unknown[] {
	return turnsIn(toolCalls).map((toolCall) => toolCall.tool_name);
}

/** What was said on a call, a line for each turn, the caller's opening "User:" as the weekly review reads them. */
export function transcriptText(transcript: unknown): string {
	return turnsIn(transcript).flatMap(spokenLine).join('\n');
}

/** Whether the receptionist rang off, rather than the caller. */
export function hasEndedTheCall(transcript: unknown): boolean {
	return turnsIn(transcript).flatMap(toolNamesIn).includes(endCallToolName);
}
