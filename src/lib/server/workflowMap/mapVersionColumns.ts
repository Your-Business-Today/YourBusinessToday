/** The columns of a map version, with the kind of place it was drawn from. */
export const versionColumns = 'id, stage, version_number, recorded_at, source_kind';

/** What one read of a map version answers. */
export type MapVersionAnswer = { data: Record<string, unknown> | null; error: unknown };
