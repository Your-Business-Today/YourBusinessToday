import { connectionHowLabels, type ConnectionHow } from './networkConnectionRules';
import { spokenProfileDate } from './profileFactDisplay';

type End = { kind: 'person' | 'organisation'; id: string; name: string; clientId: string | null };
type Connection = { from: End; to: End; how: ConnectionHow; since: string | null };

/** The end of a connection that is not the record being read: a person, or a lead by its client id. */
export function otherEnd(connection: Connection, subjectId: string): End {
	if (isEnd(connection.from, subjectId)) return connection.to;
	return connection.from;
}

function isEnd(end: End, subjectId: string): boolean {
	return end.id === subjectId || end.clientId === subjectId;
}

const personEnd = 'person';

/** Where a connection's end opens: a person's page, a lead's page, or nowhere for an organisation on no register. */
export function endPage(end: End): string | null {
	if (end.kind === personEnd) return `/people/${end.id}`;
	if (end.clientId === null) return null;
	return `/clients/${end.clientId}`;
}

/** How they are connected and since when, as a reader says it: worked together since 2019. */
export function connectionPhrase(connection: Connection): string {
	const how = connectionHowLabels[connection.how];
	if (connection.since === null) return how;
	return `${how} since ${spokenProfileDate(connection.since)}`;
}
