/** One export kept on a project, as its row holds it. */
export type LegacyArchive = {
	id: string;
	projectId: string;
	sourceSystem: string;
	exportReference: string;
	exportBuiltAt: string;
	loadedBy: string | null;
	startedAt: string;
	laidOutAt: string | null;
	completedAt: string | null;
};

/** The columns a legacy archive is read with. */
export const legacyArchiveColumns =
	'id, project_id, source_system, export_reference, export_built_at, loaded_by, started_at, laid_out_at, completed_at';

/** A legacy archive from its row. */
export function parseLegacyArchive(row: Record<string, unknown>): LegacyArchive {
	return {
		id: String(row.id),
		projectId: String(row.project_id),
		sourceSystem: String(row.source_system),
		exportReference: String(row.export_reference),
		exportBuiltAt: String(row.export_built_at),
		loadedBy: (row.loaded_by as string | null) ?? null,
		startedAt: String(row.started_at),
		laidOutAt: (row.laid_out_at as string | null) ?? null,
		completedAt: (row.completed_at as string | null) ?? null
	};
}

/** Whether the archive is finished, so nothing adds to it any more. */
export function isFinished(archive: LegacyArchive): boolean {
	return archive.completedAt !== null;
}

/** Whether the archive's pieces have been laid out from its manifest. */
export function isLaidOut(archive: LegacyArchive): boolean {
	return archive.laidOutAt !== null;
}
