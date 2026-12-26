import { callerMessageFields, callerMessageKinds, callerMessageLimits } from './callerMessage';
import { receptionistVariables, searchToolDescription, searchToolName, searchWordsDescription, takeMessageDescription, takeMessageToolName } from './receptionistInstructions';

/** The header each knock carries its call's key in, and the field a search's words are in. */
export const callKeyHeader = 'x-receptionist-key';
export const searchWordsField = 'search';

/** The doors on this site a line's receptionist knocks on during a call. */
export type ReceptionistDoors = { search: string; message: string };

type Tool = Record<string, unknown>;
type Asked = { required: string[]; properties: Record<string, unknown> };

const doorDeadlineSeconds = 10;

function textAsked(description: string): Tool {
	return { type: 'string', description };
}

function carriedByTheCall(variable: string): Tool {
	return { type: 'string', dynamic_variable: variable };
}

function doorTool(name: string, description: string, url: string, asked: Asked): Tool {
	return {
		type: 'webhook',
		name,
		description,
		response_timeout_secs: doorDeadlineSeconds,
		api_schema: {
			url,
			method: 'POST',
			request_headers: { [callKeyHeader]: { variable_name: receptionistVariables.callKey } },
			request_body_schema: { type: 'object', ...asked }
		}
	};
}

const searchAsked: Asked = { required: [searchWordsField], properties: { [searchWordsField]: textAsked(searchWordsDescription) } };

const messageAsked: Asked = {
	required: [callerMessageFields.callId, callerMessageFields.callerNumber, callerMessageFields.kind, callerMessageFields.message],
	properties: {
		[callerMessageFields.callId]: carriedByTheCall(receptionistVariables.callId),
		[callerMessageFields.callerNumber]: carriedByTheCall(receptionistVariables.callerNumber),
		[callerMessageFields.kind]: {
			...textAsked(
				'lead when someone new wants to buy or asks for a quote; request when an existing customer wants something done or put right; message for anything else.'
			),
			enum: Object.values(callerMessageKinds)
		},
		[callerMessageFields.askedFor]: textAsked('Who it is for: the name from your list that the caller means, else the name they said. Leave out when they named nobody.'),
		[callerMessageFields.callerName]: textAsked("The caller's name, as they gave it."),
		[callerMessageFields.callerCompany]: textAsked("The caller's company, if they gave one."),
		[callerMessageFields.callbackNumber]: textAsked('The number to ring back, in digits, only when it is not the one they are ringing from.'),
		[callerMessageFields.message]: textAsked(`What the caller wants passed on, in their own words, at most ${callerMessageLimits.longestMessage} characters.`),
		[callerMessageFields.isUrgent]: { type: 'boolean', description: 'true only when the caller says it cannot wait.' }
	}
};

/** All a receptionist can do on a call besides ending it: search its company's pages and take a message. */
export function receptionistTools({ search, message }: ReceptionistDoors): Tool[] {
	return [
		doorTool(searchToolName, searchToolDescription, search, searchAsked),
		doorTool(takeMessageToolName, takeMessageDescription, message, messageAsked)
	];
}
