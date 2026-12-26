/** What a message is: something to pass on, a new customer asking to buy, or something a customer wants done. */
export const callerMessageKinds = { message: 'message', lead: 'lead', request: 'request' } as const;

export type CallerMessageKind = (typeof callerMessageKinds)[keyof typeof callerMessageKinds];

/** The limits of phone_line_messages (0518), stated once for the door, the receptionist's tool and the migration. */
export const callerMessageLimits = {
	longestAskedFor: 120,
	longestCallerName: 120,
	longestCallerCompany: 120,
	longestCallbackNumber: 32,
	longestMessage: 2000,
	mostOnOneCall: 3
} as const;

/** The fields the receptionist sends a message in. */
export const callerMessageFields = {
	callId: 'callId',
	callerNumber: 'callerNumber',
	kind: 'kind',
	askedFor: 'askedFor',
	callerName: 'callerName',
	callerCompany: 'callerCompany',
	callbackNumber: 'callbackNumber',
	message: 'message',
	isUrgent: 'isUrgent'
} as const;

/** A message as the receptionist gives it, checked against its columns. */
export type CallerMessageGiven = {
	callId: string;
	kind: CallerMessageKind;
	askedFor: string;
	callerName: string;
	callerCompany: string;
	callbackNumber: string;
	message: string;
	isUrgent: boolean;
};

/** A message as YBT keeps it, with who it landed with and what it was raised as. */
export type CallerMessage = CallerMessageGiven & {
	id: string;
	lineId: string;
	takenAt: string;
	landedAt: string | null;
	landedFor: string | null;
	todoId: string | null;
	clientId: string | null;
	taskId: string | null;
};
