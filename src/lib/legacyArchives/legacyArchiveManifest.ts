import type { KeptSqlFileName } from './legacyArchiveLimits';

/** One column of an exported table, with the type `schema.md` gives it, or blank where it gives none. */
export type ManifestColumn = { name: string; type: string };

/** A piece of the export sent as one file: its size and fingerprint as the person's machine read them. */
export type ManifestPiece = { byteCount: number; sha256: string };

/** An exported table, sent as `tables/<name>.csv`, with the rows the export holds for it. */
export type ManifestTable = ManifestPiece & { name: string; columns: ManifestColumn[]; rowCount: number };

/** A stored file of the system, sent from `files/<container>/<path>` in its original format. */
export type ManifestFile = ManifestPiece & { container: string; path: string };

/** One of the files that keep the SQL: `database.bacpac`, `schema.md` or `README.md`. */
export type ManifestSqlFile = ManifestPiece & { name: KeptSqlFileName };

/** What an export declares it holds, as the script in tools/legacy_archive reads it off the unzipped export. */
export type ArchiveManifest = { tables: ManifestTable[]; files: ManifestFile[]; sqlFiles: ManifestSqlFile[] };

/** Where each piece sits in the unzipped export, which is how the person's script and every answer name it. */
export const exportPathOf = {
	table: (table: { name: string }) => `tables/${table.name}.csv`,
	file: (file: { container: string; path: string }) => `files/${file.container}/${file.path}`,
	sqlFile: (sqlFile: { name: string }) => sqlFile.name
} as const;
