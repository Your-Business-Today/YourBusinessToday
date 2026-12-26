import { callerMessageKindLabels } from './callerMessageWords';
import type { CallerMessage } from './callerMessage';

const callTypes = { messageTaken: 'message taken', questionAnswered: 'question answered', putThrough: 'put through' } as const;
const ringBack = 'ring back';
const yes = 'yes';

type SaidField = 'callerName' | 'callerCompany' | 'askedFor';

function firstSaid(messages: CallerMessage[], field: SaidField): string | undefined {
	const said = messages.map((message) => message[field]);
	return said.find((words) => words !== '');
}

/** The call details kept with a receptionist's call, named as Ellie names hers, so that the weekly review reads both alike. */
export function callDetailsFrom(messages: CallerMessage[]): Record<string, string> {
	if (messages.length === 0) return { call_type: callTypes.questionAnswered };
	const isUrgent = messages.some((message) => message.isUrgent);
	const kinds = messages.map((message) => callerMessageKindLabels[message.kind]);
	const details = {
		call_type: callTypes.messageTaken,
		caller_name: firstSaid(messages, 'callerName'),
		caller_company: firstSaid(messages, 'callerCompany'),
		asked_for: firstSaid(messages, 'askedFor'),
		urgent: isUrgent ? yes : undefined,
		reason: [...new Set(kinds)].join(', '),
		action_needed: ringBack
	};
	return Object.fromEntries(Object.entries(details).filter((detail): detail is [string, string] => detail[1] !== undefined));
}

/** The same details for a call the receptionist passed on, naming who was rung as who the caller asked for. */
export function detailsOfPassedCall(details: Record<string, string>, personRung: string): Record<string, string> {
	return { ...details, call_type: callTypes.putThrough, asked_for: personRung };
}
