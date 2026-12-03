import type { ConnectionHow } from '$lib/data/networkConnectionRules';

/** One end of a kept connection, named: a person or an organisation, and the lead it is where it is one. */
export type NamedEnd = { kind: 'person' | 'organisation'; id: string; name: string; clientId: string | null };

/** A kept connection with both ends named, and the capture it was read from, or none when a person added it by hand. */
export type HeldConnection = {
	id: string;
	from: NamedEnd;
	to: NamedEnd;
	how: ConnectionHow;
	since: string | null;
	captureId: string | null;
};

export const connectionColumns =
	'id, how, since, capture_id, ' +
	'from_person:people!from_person_id(id, name), to_person:people!to_person_id(id, name), ' +
	'from_organisation:network_organisations!from_network_organisation_id(id, name, client_id), ' +
	'to_organisation:network_organisations!to_network_organisation_id(id, name, client_id)';

export function parseConnectionRecord(row: Record<string, unknown>): HeldConnection {
	return {
		id: row.id as string,
		from: namedEnd(row.from_person, row.from_organisation),
		to: namedEnd(row.to_person, row.to_organisation),
		how: row.how as ConnectionHow,
		since: (row.since as string | null) ?? null,
		captureId: (row.capture_id as string | null) ?? null
	};
}

function namedEnd(person: unknown, organisation: unknown): NamedEnd {
	if (person !== null && person !== undefined) return endOf('person', person as Record<string, unknown>);
	return endOf('organisation', (organisation ?? {}) as Record<string, unknown>);
}

function endOf(kind: NamedEnd['kind'], row: Record<string, unknown>): NamedEnd {
	return { kind, id: row.id as string, name: (row.name ?? '') as string, clientId: (row.client_id as string | null) ?? null };
}
