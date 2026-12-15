import { everySourceKind, isSourceKind, sourceKindWhenUnnamed, type SourceKind } from '$lib/data/sourceKind';
import { trimmedText } from '$lib/data/trimmedText';

export const sourceKindRefusal = `Give sourceKind as one of ${everySourceKind.join(', ')}, or leave it out for own_systems. Nothing was filed.`;

/** The kind as given, own systems when none is named, or null when it is not a kind the column accepts. */
export function validateSourceKind(given: unknown): SourceKind | null {
	const named = trimmedText(given);
	if (named === '') return sourceKindWhenUnnamed;
	return isSourceKind(named) ? named : null;
}
