import { phoneLineFields, phoneLinePatterns } from '../phoneLineLimits';
import { givenText, lineCodeRefusal } from '../phoneLineRules';
import type { ReceptionistGiven } from './lineReceptionist';
import { receptionistRefusals } from './receptionistRefusals';

/** The receptionist asked for on a line, or the sentence saying which part does not fit. */
export function validateReceptionist(given: Record<string, string>): ReceptionistGiven | string {
	const lineCode = givenText(given, phoneLineFields.lineCode);
	const chatbotId = givenText(given, phoneLineFields.chatbotId);
	const codeRefusal = lineCodeRefusal(lineCode);
	if (codeRefusal !== null) return codeRefusal;
	return phoneLinePatterns.uuid.test(chatbotId) ? { lineCode, chatbotId } : receptionistRefusals.chatbotNotChosen;
}
