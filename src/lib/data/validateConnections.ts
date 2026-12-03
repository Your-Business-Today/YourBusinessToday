import { connectionHows, networkConnectionLimits, type ConnectionHow } from './networkConnectionRules';
import { factChoice, factDate, factId, factList, isRefusal, type Refusal } from './factFieldReading';
import { validateConnectionEnd, type ConnectionEnd } from './validateConnectionEnd';

export type ConnectionRead = { from: ConnectionEnd; to: ConnectionEnd; how: ConnectionHow; since: string | null };

/** The connections one capture shows, checked before anything is written. */
export type ConnectionsRead = { captureId: string; connections: ConnectionRead[] };

/** The connections as given, or one sentence naming the first field that does not fit. */
export function validateConnections(input: Record<string, unknown>): ConnectionsRead | string {
	const captureId = factId(input.captureId, 'captureId') ?? { refusal: 'captureId is needed: the capture the connections were read from.' };
	if (isRefusal(captureId)) return captureId.refusal;
	const items = factList(input.connections, 'connections', networkConnectionLimits.mostConnections);
	if (isRefusal(items)) return items.refusal;
	if (items.length === 0) return 'connections holds at least one connection.';
	const connections: ConnectionRead[] = [];
	for (const [index, item] of items.entries()) {
		const connection = validateConnection(item, `connections[${index}]`);
		if (isRefusal(connection)) return connection.refusal;
		connections.push(connection);
	}
	return { captureId, connections };
}

function validateConnection(value: unknown, field: string): ConnectionRead | Refusal {
	const given = (value ?? {}) as Record<string, unknown>;
	const from = validateConnectionEnd(given.from, `${field}.from`);
	if (isRefusal(from)) return from;
	const to = validateConnectionEnd(given.to, `${field}.to`);
	if (isRefusal(to)) return to;
	const how = factChoice(given.how, `${field}.how`, connectionHows);
	if (isRefusal(how)) return how;
	const since = factDate(given.since, `${field}.since`);
	if (isRefusal(since)) return since;
	return { from, to, how, since };
}
