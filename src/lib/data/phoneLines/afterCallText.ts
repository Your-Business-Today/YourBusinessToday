import { CallOutcomes, type CallOutcome } from './phoneLineCall';

/** A call that rang the team, as the text sent after it tells it. */
export type FinishedCall = {
	lineName: string;
	caller: string;
	outcome: CallOutcome;
	answeredBy: string | null;
	answeredSeconds: number | null;
	isTakenByEllie: boolean;
};

const withheldCaller = 'unknown';
const secondsInAMinute = 60;

function callerWords(caller: string): string {
	return caller === withheldCaller ? 'a withheld number' : caller;
}

function lengthWords(answeredSeconds: number | null): string {
	const seconds = answeredSeconds ?? 0;
	if (seconds < secondsInAMinute) return 'under a minute';
	return `${Math.round(seconds / secondsInAMinute)} min`;
}

function missedSentence(isTakenByEllie: boolean): string {
	if (isTakenByEllie) return 'Nobody picked up, so Ellie took it and will send the message.';
	return 'Nobody picked up, so please ring them back.';
}

function outcomeSentence(call: FinishedCall): string {
	if (call.outcome === CallOutcomes.missed) return missedSentence(call.isTakenByEllie);
	if (call.outcome === CallOutcomes.callerHungUp) return 'They rang off before anyone picked up.';
	return `${call.answeredBy ?? 'Someone'} took it, ${lengthWords(call.answeredSeconds)}.`;
}

/** The text everyone rung on a line gets after each call, so they all know who rang and who dealt with it. */
export function afterCallText(call: FinishedCall): string {
	return `${call.lineName}: call from ${callerWords(call.caller)}. ${outcomeSentence(call)}`;
}
