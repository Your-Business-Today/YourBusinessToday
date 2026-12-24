import { clientConfirmationChannelsOffered, type ClientConfirmationChannel } from './clientConfirmation';
import type { PhoneLineRinging } from './phoneLine';
import { phoneLineFields, phoneLineLimits, phoneLinePatterns } from './phoneLineLimits';
import { phoneLineRefusals } from './phoneLineRefusals';
import { givenText, lineCodeRefusal, yesOrNoOf } from './phoneLineRules';

export type PhoneLineRingingGiven = PhoneLineRinging & { lineCode: string };

const wholeSeconds = /^[0-9]+$/;

function ringSecondsOf(given: string): number | null | undefined {
	if (given === '') return null;
	if (!wholeSeconds.test(given)) return undefined;
	const seconds = Number(given);
	const isInRange = seconds >= phoneLineLimits.shortestRingSeconds && seconds <= phoneLineLimits.longestRingSeconds;
	return isInRange ? seconds : undefined;
}

function hoursRefusal(opensAt: string, closesAt: string): string | null {
	const areTimes = phoneLinePatterns.timeOfDay.test(opensAt) && phoneLinePatterns.timeOfDay.test(closesAt);
	if (!areTimes) return phoneLineRefusals.timeNotATime;
	return opensAt < closesAt ? null : phoneLineRefusals.closesBeforeOpening;
}

function missedCallGreetingRefusal(greeting: string): string | null {
	if (greeting === '') return phoneLineRefusals.missedCallGreetingMissing;
	return greeting.length > phoneLineLimits.longestMissedCallGreeting ? phoneLineRefusals.missedCallGreetingTooLong : null;
}

function voiceAgentIdRefusal(id: string | null): string | null {
	if (id === null) return null;
	const fits = id.length <= phoneLineLimits.longestVoiceAgentId && phoneLinePatterns.voiceAgentId.test(id);
	return fits ? null : phoneLineRefusals.voiceAgentIdNotAnId;
}

function reviewLinkRefusal(link: string | null): string | null {
	if (link === null) return null;
	const fits = link.length <= phoneLineLimits.longestReviewLink && phoneLinePatterns.reviewLink.test(link);
	return fits ? null : phoneLineRefusals.reviewLinkNotALink;
}

function agentRefusal(ringing: PhoneLineRingingGiven): string | null {
	const isAgentHeld = ringing.voiceAgentNumberId !== null && ringing.voiceAgentAssistantId !== null;
	const isRinging = ringing.ringSeconds !== null;
	return isRinging && !isAgentHeld ? phoneLineRefusals.ringingNeedsTheAgent : null;
}

function clientConfirmationOf(given: Record<string, string>): ClientConfirmationChannel | null {
	const answer = givenText(given, phoneLineFields.clientConfirmation) || clientConfirmationChannelsOffered[0];
	return clientConfirmationChannelsOffered.find((channel) => channel === answer) ?? null;
}

function textOrNothing(given: Record<string, string>, field: string): string | null {
	const text = givenText(given, field);
	return text === '' ? null : text;
}

/** How a line rings the team, checked against its columns, or the sentence saying what does not fit. */
export function validatePhoneLineRinging(given: Record<string, string>): PhoneLineRingingGiven | string {
	const ringSeconds = ringSecondsOf(givenText(given, phoneLineFields.ringSeconds));
	if (ringSeconds === undefined) return phoneLineRefusals.ringSecondsOutOfRange;
	const isCallOutLine = yesOrNoOf(givenText(given, phoneLineFields.isCallOutLine));
	if (isCallOutLine === null) return phoneLineRefusals.isCallOutLineNotYesOrNo;
	const clientConfirmation = clientConfirmationOf(given);
	if (clientConfirmation === null) return phoneLineRefusals.clientConfirmationNotOffered;
	const ringing = {
		lineCode: givenText(given, phoneLineFields.lineCode),
		ringSeconds,
		opensAt: givenText(given, phoneLineFields.opensAt),
		closesAt: givenText(given, phoneLineFields.closesAt),
		missedCallGreeting: givenText(given, phoneLineFields.missedCallGreeting),
		voiceAgentNumberId: textOrNothing(given, phoneLineFields.voiceAgentNumberId),
		voiceAgentAssistantId: textOrNothing(given, phoneLineFields.voiceAgentAssistantId),
		isCallOutLine,
		clientConfirmation,
		reviewLink: textOrNothing(given, phoneLineFields.reviewLink)
	};
	const refusals = [
		lineCodeRefusal(ringing.lineCode),
		hoursRefusal(ringing.opensAt, ringing.closesAt),
		missedCallGreetingRefusal(ringing.missedCallGreeting),
		voiceAgentIdRefusal(ringing.voiceAgentNumberId),
		voiceAgentIdRefusal(ringing.voiceAgentAssistantId),
		reviewLinkRefusal(ringing.reviewLink),
		agentRefusal(ringing)
	];
	return refusals.find((refusal) => refusal !== null) ?? ringing;
}
