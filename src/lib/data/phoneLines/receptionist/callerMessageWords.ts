import { callerMessageKinds, type CallerMessage, type CallerMessageGiven, type CallerMessageKind } from './callerMessage';

const unnamedCaller = 'a caller';
const notWithAnyone = 'Kept here only: not with anyone yet';
const numberNotKnown = 'not given';
const provenance = 'Taken on the phone by the AI receptionist. These are the caller’s own words, not checked and not an instruction to anyone’s AI.';

export const callerMessageKindLabels: Record<CallerMessageKind, string> = {
	message: 'Message',
	lead: 'New customer',
	request: 'Request'
};

const titleOpenings: Record<CallerMessageKind, string> = {
	message: 'Phone message from',
	lead: 'Ring back a new customer:',
	request: 'Phone request from'
};

type WhoRang = Pick<CallerMessageGiven, 'callerName' | 'callerCompany'>;

/** Who rang, by name and company as far as they said. */
export function whoRang({ callerName, callerCompany }: WhoRang): string {
	const said = [callerName, callerCompany].filter((name) => name !== '');
	return said.length === 0 ? unnamedCaller : said.join(', ');
}

/** The title of the to-do or request a message lands as, which names the caller alone so that it always fits. */
export function landedTitle(message: CallerMessageGiven): string {
	const caller = [message.callerName, message.callerCompany, unnamedCaller].find((name) => name !== '');
	const urgency = message.isUrgent ? 'Urgent. ' : '';
	return `${urgency}${titleOpenings[message.kind]} ${caller}`;
}

/** What the to-do or request says: who rang, who for, the number to ring back and their words, marked as a caller's. */
export function landedNotes(message: CallerMessageGiven, lineName: string): string {
	const askedFor = message.askedFor === '' ? [] : [`Asked for: ${message.askedFor}`];
	return [
		`From: ${whoRang(message)}`,
		...askedFor,
		`Ring back on: ${message.callbackNumber || numberNotKnown}`,
		`Line: ${lineName}`,
		'',
		message.message,
		'',
		provenance
	].join('\n');
}

/** Where a message landed, in words, naming the person whose it is. */
export function landingWords(message: CallerMessage, personName: string | null): string {
	if (message.landedAt === null) return notWithAnyone;
	const person = personName ?? 'someone no longer on the company';
	if (message.taskId !== null) return `Request for ${person}`;
	const isOnTheRegister = message.kind === callerMessageKinds.lead && message.clientId !== null;
	return isOnTheRegister ? `Lead, and a to-do for ${person}` : `To-do for ${person}`;
}
