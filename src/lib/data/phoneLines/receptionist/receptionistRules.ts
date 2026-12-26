import { phoneLineFields, phoneLinePatterns } from '../phoneLineLimits';
import { givenText, lineCodeRefusal } from '../phoneLineRules';
import type { ReceptionistGiven } from './lineReceptionist';
import { receptionistRefusals } from './receptionistRefusals';

/** The receptionist asked for on a line, or the sentence saying which part does not fit. */
export function validateReceptionist(given: Record<string, string>): ReceptionistGiven | string {
	const lineCode = givenText(given, phoneLineFields.lineCode);
	const chatbotId = givenText(given, phoneLineFields.chatbotId);
	const requestsProjectId = givenText(given, phoneLineFields.requestsProjectId);
	const isProjectRefused = requestsProjectId !== '' && !phoneLinePatterns.uuid.test(requestsProjectId);
	const codeRefusal = lineCodeRefusal(lineCode);
	if (codeRefusal !== null) return codeRefusal;
	if (!phoneLinePatterns.uuid.test(chatbotId)) return receptionistRefusals.chatbotNotChosen;
	if (isProjectRefused) return receptionistRefusals.projectNotTheCompanys;
	return { lineCode, chatbotId, requestsProjectId: requestsProjectId === '' ? null : requestsProjectId };
}
