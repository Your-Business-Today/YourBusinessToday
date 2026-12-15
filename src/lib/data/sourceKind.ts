/**
 * The kind of place something kept about a business came from, as business_brain_sources.kind and
 * workflow_map_versions.source_kind accept it (migration 0470). The first terms hold back only the business's own systems.
 */
export const sourceKind = { public: 'public', told: 'told', ownSystems: 'own_systems' } as const;

export type SourceKind = (typeof sourceKind)[keyof typeof sourceKind];

export const everySourceKind: SourceKind[] = Object.values(sourceKind);

/** The kind a source takes when none is named: the one the first terms hold back. */
export const sourceKindWhenUnnamed: SourceKind = sourceKind.ownSystems;

export const sourceKindNames: Record<SourceKind, string> = {
	public: 'Public',
	told: 'Told to us, not verified',
	own_systems: 'Their own systems'
};

export const sourceKindMeanings: Record<SourceKind, string> = {
	public: 'published where anyone can read it, such as a website or Companies House',
	told: 'said by a person and checked against nothing yet',
	own_systems: "read from the organisation's own systems, files or mail"
};

export function isSourceKind(value: string): value is SourceKind {
	return (everySourceKind as string[]).includes(value);
}

/** The kind as a stored value says it; anything kept before the kind was, or unreadable, is the held kind. */
export function sourceKindOf(stored: unknown): SourceKind {
	const value = String(stored ?? '');
	return isSourceKind(value) ? value : sourceKindWhenUnnamed;
}

/** Whether the first terms hold this kind back until a lead accepts them. */
export function isHeldUntilFirstTerms(kind: SourceKind): boolean {
	return kind === sourceKind.ownSystems;
}

/** The kind in a sentence, for a page or a map to say where it came from. */
export function sourceKindSentence(kind: SourceKind): string {
	return `${sourceKindNames[kind]}: ${sourceKindMeanings[kind]}.`;
}
