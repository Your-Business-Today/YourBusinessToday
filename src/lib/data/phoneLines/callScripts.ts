/** What YBT tells the phone network to do with a call, in the network's own markup (TwiML). */

const xmlEntities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };
const speakingVoice = 'Polly.Amy';
const secondsToPressToAnswer = 6;
const answeringKey = '1';
const longestVoicemailSeconds = 120;

function escapedForXml(text: string): string {
	return text.replace(/[&<>"']/g, (character) => xmlEntities[character]);
}

function response(body: string): string {
	return `<?xml version="1.0" encoding="UTF-8"?><Response>${body}</Response>`;
}

function spoken(words: string): string {
	return `<Say voice="${speakingVoice}">${escapedForXml(words)}</Say>`;
}

export type RingingPlan = { lineNumber: string; numbers: string[]; ringSeconds: number; afterRingingAddress: string; screeningAddress: string };

/**
 * Rings every phone in the group at once, showing the line's own number rather than the caller's, so the team knows
 * which company the call is for; the first to press to answer takes the call, and nobody answering moves on.
 */
export function ringTheTeamScript(plan: RingingPlan): string {
	const screening = escapedForXml(plan.screeningAddress);
	const numbers = plan.numbers.map((number) => `<Number url="${screening}" method="POST">${escapedForXml(number)}</Number>`);
	const callerId = `callerId="${escapedForXml(plan.lineNumber)}"`;
	const dial = `<Dial ${callerId} timeout="${plan.ringSeconds}" answerOnBridge="true" action="${escapedForXml(plan.afterRingingAddress)}" method="POST">`;
	return response(`${dial}${numbers.join('')}</Dial>`);
}

/** What a team member hears on picking up: a press to take the call, so a voicemail that answers never takes it. */
export function screeningScript(lineName: string, answeredAddress: string): string {
	const gather = `<Gather numDigits="1" timeout="${secondsToPressToAnswer}" action="${escapedForXml(answeredAddress)}" method="POST">`;
	const prompt = spoken(`A call for ${lineName}. Press ${answeringKey} to take it.`);
	return response(`${gather}${prompt}</Gather><Hangup/>`);
}

/** Whether a team member pressed the key that takes the call. */
export function isPressToAnswer(digits: string): boolean {
	return digits === answeringKey;
}

/** Puts the team member through to the caller. */
export const connectScript = response('');

/** Ends this leg of the call. */
export const hangUpScript = response('<Hangup/>');

/** Said to a caller when the voice agent cannot be reached, so the call never falls silent. */
export const agentUnreachableScript = response(
	`${spoken('Sorry, nobody can take your call just now. Please call again in a few minutes.')}<Hangup/>`
);

/**
 * A plain voicemail, for a company that holds no receptionist minutes: the caller leaves a message after the tone and
 * the network keeps the recording, so no minute of the voice agent is used. Once it ends the call goes to the address given.
 */
export function voicemailScript(voicemailLeftAddress: string): string {
	const greeting = spoken('Sorry, nobody can take your call just now. Please leave a message after the tone.');
	const recording = `<Record maxLength="${longestVoicemailSeconds}" playBeep="true" action="${escapedForXml(voicemailLeftAddress)}" method="POST"/>`;
	return response(`${greeting}${recording}<Hangup/>`);
}
