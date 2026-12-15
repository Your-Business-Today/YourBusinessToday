import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

const versionColumns = 'id, stage, version_number, recorded_at, source_kind';
const versionColumnsBeforeSourceKind = 'id, stage, version_number, recorded_at';

/** What one read of a map version answers. */
export type MapVersionAnswer = { data: Record<string, unknown> | null; error: unknown };

/**
 * Reads a map version with the kind of place it was drawn from, and again without it while migration 0470 has not
 * run, so every version reads as drawn from the organisation's own systems until it has.
 */
export async function withMapVersionColumns(query: (columns: string) => PromiseLike<MapVersionAnswer>): Promise<MapVersionAnswer> {
	const withSourceKind = await query(versionColumns);
	if (!isSchemaNotYetMigrated(withSourceKind.error)) return withSourceKind;
	return query(versionColumnsBeforeSourceKind);
}
