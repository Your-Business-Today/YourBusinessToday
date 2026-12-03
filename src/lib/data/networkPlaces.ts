/** How a place on the network graph is keyed: a person, a lead or client, or an organisation on no register. */
export const placeKinds = { person: 'person', lead: 'lead', organisation: 'organisation' } as const;
export type PlaceKind = (typeof placeKinds)[keyof typeof placeKinds];

const keySeparator = ':';

export function placeKey(kind: PlaceKind, id: string): string {
	return `${kind}${keySeparator}${id}`;
}

export function placeOfKey(key: string): { kind: PlaceKind; id: string } {
	const [kind, id] = key.split(keySeparator);
	return { kind: kind as PlaceKind, id };
}
