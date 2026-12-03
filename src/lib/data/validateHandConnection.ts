import { connectionHows, networkConnectionLimits, type ConnectionHow } from './networkConnectionRules';
import { factChoice, factDate, factId, isRefusal, requiredFactText } from './factFieldReading';

/** Who a person knows, as someone types it in by hand: the other person by their record or by name, how, and since when. */
export type HandConnection = { personId: string; other: { personId: string } | { name: string }; how: ConnectionHow; since: string | null };

/** The connection as given, or one sentence naming the first field that does not fit. */
export function validateHandConnection(input: Record<string, unknown>): HandConnection | string {
	const personId = factId(input.personId, 'personId') ?? { refusal: 'personId is needed: the person who knows them.' };
	if (isRefusal(personId)) return personId.refusal;
	const other = otherEnd(input);
	if (isRefusal(other)) return other.refusal;
	const how = factChoice(input.how, 'how', connectionHows);
	if (isRefusal(how)) return how.refusal;
	const since = factDate(input.since, 'since');
	if (isRefusal(since)) return since.refusal;
	const isToThemselves = 'personId' in other && other.personId === personId;
	if (isToThemselves) return 'A person cannot be connected to themselves. Nothing was saved.';
	return { personId, other, how, since };
}

function otherEnd(input: Record<string, unknown>) {
	const hasOtherRecord = typeof input.otherPersonId === 'string' && input.otherPersonId !== '';
	if (!hasOtherRecord) {
		const name = requiredFactText(input.otherName, 'otherName', networkConnectionLimits.longestPersonName);
		return isRefusal(name) ? name : { name };
	}
	const otherPersonId = factId(input.otherPersonId, 'otherPersonId');
	if (isRefusal(otherPersonId)) return otherPersonId;
	return { personId: otherPersonId as string };
}
