/** One row of the old portal's side bar: its label and its path, `{project}` standing for the project picked. */
export type ArchiveRow = { label: string; portalPath: string };

/** One folder of the old portal's side bar, as the archive draws it. */
export type ArchiveFolder = { label: string; rows: ArchiveRow[] };

export const projectPlaceholder = '{project}';

/** A row of the side bar from its label and its path. */
export const row = (label: string, portalPath: string): ArchiveRow => ({
	label,
	portalPath
});
