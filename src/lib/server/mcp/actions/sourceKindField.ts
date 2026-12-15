import { everySourceKind, sourceKind, sourceKindMeanings, sourceKindWhenUnnamed } from '$lib/data/sourceKind';

const meanings = everySourceKind.map((kind) => `${kind} (${sourceKindMeanings[kind]})`).join(', ');

/** The kind of place a new source or a map version came from, on every filing that keeps knowledge of a business. */
export const sourceKindField = {
	type: 'string',
	enum: [...everySourceKind],
	description:
		`The kind of place it came from: ${meanings}. Left out, it is ${sourceKindWhenUnnamed}. Say what it truly is: ` +
		`a lead that has not accepted the first terms can have ${sourceKind.public} and ${sourceKind.told} knowledge kept, and nothing of its own systems.`
};
