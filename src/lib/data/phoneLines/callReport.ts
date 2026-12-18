/** What the voice agent reports when a call to a line ends, as the call email is written from it. */
export type CallReport = {
	callId: string;
	lineNumber: string;
	lineLabel: string;
	agentName: string;
	caller: string;
	startedAt: string | null;
	durationSeconds: number | null;
	summary: string;
	endedReason: string;
	recordingLink: string;
	details: Record<string, string>;
	transcript: string;
};

type Body = Record<string, unknown>;

export const endOfCallReport = 'end-of-call-report';
const summaryDetailNames = ['call_summary', 'summary'];
const withheldCaller = 'withheld';
const millisecondsInASecond = 1000;

function bodyOf(value: unknown): Body {
	return value !== null && typeof value === 'object' ? (value as Body) : {};
}

function textOf(value: unknown): string {
	return typeof value === 'string' ? value : '';
}

function detailText(value: unknown): string {
	if (value === null || value === undefined) return '';
	return typeof value === 'object' ? JSON.stringify(value) : String(value);
}

function detailsFrom(analysis: Body): Record<string, string> {
	const found: Record<string, unknown> = { ...bodyOf(analysis.structuredData) };
	for (const output of Object.values(bodyOf(analysis.structuredOutputs))) {
		const named = bodyOf(output);
		if (typeof named.name === 'string' && named.result !== undefined) found[named.name] = named.result;
	}
	return Object.fromEntries(Object.entries(found).map(([name, value]) => [name, detailText(value)]));
}

function withoutSummary(details: Record<string, string>): Record<string, string> {
	return Object.fromEntries(Object.entries(details).filter(([name]) => !summaryDetailNames.includes(name)));
}

function durationOf(message: Body): number | null {
	if (typeof message.durationSeconds === 'number' && message.durationSeconds > 0) return message.durationSeconds;
	const startedAt = textOf(message.startedAt);
	const endedAt = textOf(message.endedAt);
	if (startedAt === '' || endedAt === '') return null;
	return (Date.parse(endedAt) - Date.parse(startedAt)) / millisecondsInASecond;
}

function summaryOf(message: Body, analysis: Body, details: Record<string, string>): string {
	return textOf(analysis.summary) || textOf(message.summary) || details.call_summary || details.summary || '';
}

/** The message a webhook carries, or null when it is not the report sent once a call has ended. */
export function endOfCallMessage(webhook: unknown): Body | null {
	const outer = bodyOf(webhook);
	const message = outer.message === undefined ? outer : bodyOf(outer.message);
	return message.type === endOfCallReport ? message : null;
}

/** The report read out of the voice agent's end-of-call message. */
export function parseCallReport(message: Body): CallReport {
	const call = bodyOf(message.call);
	const analysis = bodyOf(message.analysis);
	const artifact = bodyOf(message.artifact);
	const line = bodyOf(message.phoneNumber ?? call.phoneNumber);
	const details = detailsFrom(analysis);
	return {
		callId: textOf(call.id),
		lineNumber: textOf(line.number),
		lineLabel: textOf(line.name),
		agentName: textOf(bodyOf(message.assistant ?? call.assistant).name),
		caller: textOf(bodyOf(message.customer ?? call.customer).number) || withheldCaller,
		startedAt: textOf(message.startedAt) || null,
		durationSeconds: durationOf(message),
		summary: summaryOf(message, analysis, details),
		endedReason: textOf(message.endedReason),
		recordingLink: textOf(message.recordingUrl) || textOf(artifact.recordingUrl),
		details: withoutSummary(details),
		transcript: textOf(message.transcript) || textOf(artifact.transcript)
	};
}
