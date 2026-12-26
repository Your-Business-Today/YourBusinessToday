import { phoneLineLimits, phoneLinePatterns } from '../phoneLineLimits';
import { callerMessageFields, callerMessageKinds, callerMessageLimits, type CallerMessageGiven, type CallerMessageKind } from './callerMessage';

type Fields = Record<string, unknown>;

const callbackPattern = /^\+?[0-9][0-9 ()-]*$/;
const kinds: string[] = Object.values(callerMessageKinds);

/** What the receptionist is told when a message does not fit, worded so that it can put it right with the caller. */
export const callerMessageRefusals = {
	callNotKnown: 'Not taken: this call has no id. Apologise and ask the caller to ring again later.',
	kindNotKnown: `Not taken: kind must be one of ${kinds.join(', ')}. Send it again.`,
	messageMissing: 'Not taken: there is no message. Ask the caller what they would like passed on.',
	messageTooLong: `Not taken: the message is over ${callerMessageLimits.longestMessage} characters. Send it again, shorter.`,
	askedForTooLong: `Not taken: who it is for is over ${callerMessageLimits.longestAskedFor} characters. Send the name alone.`,
	callerNameTooLong: `Not taken: the caller's name is over ${callerMessageLimits.longestCallerName} characters. Send the name alone.`,
	callerCompanyTooLong: `Not taken: the caller's company is over ${callerMessageLimits.longestCallerCompany} characters. Send its name alone.`,
	callbackNotANumber: 'Not taken: the number to ring back is not a phone number. Ask the caller to say it again, digit by digit.'
} as const;

function textIn(fields: Fields, field: string): string {
	const value = fields[field];
	return typeof value === 'string' ? value.trim() : '';
}

function callRefusal(callId: string): string | null {
	const fits = callId.length <= phoneLineLimits.longestVoiceAgentId && phoneLinePatterns.voiceAgentId.test(callId);
	return fits ? null : callerMessageRefusals.callNotKnown;
}

function messageRefusal(message: string): string | null {
	if (message === '') return callerMessageRefusals.messageMissing;
	return message.length > callerMessageLimits.longestMessage ? callerMessageRefusals.messageTooLong : null;
}

function callbackRefusal(callbackNumber: string): string | null {
	const isLeftOut = callbackNumber === '';
	const fits = callbackNumber.length <= callerMessageLimits.longestCallbackNumber && callbackPattern.test(callbackNumber);
	return isLeftOut || fits ? null : callerMessageRefusals.callbackNotANumber;
}

function lengthRefusal(text: string, longest: number, refusal: string): string | null {
	return text.length > longest ? refusal : null;
}

function refusalOf(given: CallerMessageGiven): string | null {
	const { longestAskedFor, longestCallerName, longestCallerCompany } = callerMessageLimits;
	const refusals = [
		callRefusal(given.callId),
		kinds.includes(given.kind) ? null : callerMessageRefusals.kindNotKnown,
		messageRefusal(given.message),
		lengthRefusal(given.askedFor, longestAskedFor, callerMessageRefusals.askedForTooLong),
		lengthRefusal(given.callerName, longestCallerName, callerMessageRefusals.callerNameTooLong),
		lengthRefusal(given.callerCompany, longestCallerCompany, callerMessageRefusals.callerCompanyTooLong),
		callbackRefusal(given.callbackNumber)
	];
	return refusals.find((refusal) => refusal !== null) ?? null;
}

/** The number the phone network gave for the caller, or none where it was withheld. */
function numberRungFrom(fields: Fields): string {
	const number = textIn(fields, callerMessageFields.callerNumber);
	return phoneLinePatterns.internationalNumber.test(number) ? number : '';
}

/**
 * The message checked against its columns, or the sentence saying what to put right. The number to ring back is the one
 * the caller gave, else the one they rang from. Nothing is cut to fit.
 */
export function validateCallerMessage(fields: Fields): CallerMessageGiven | string {
	const given = {
		callId: textIn(fields, callerMessageFields.callId),
		kind: textIn(fields, callerMessageFields.kind) as CallerMessageKind,
		askedFor: textIn(fields, callerMessageFields.askedFor),
		callerName: textIn(fields, callerMessageFields.callerName),
		callerCompany: textIn(fields, callerMessageFields.callerCompany),
		callbackNumber: textIn(fields, callerMessageFields.callbackNumber) || numberRungFrom(fields),
		message: textIn(fields, callerMessageFields.message),
		isUrgent: fields[callerMessageFields.isUrgent] === true
	};
	return refusalOf(given) ?? given;
}
