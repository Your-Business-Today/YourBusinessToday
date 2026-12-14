const gigabyte = 1024 * 1024 * 1024;

/** The limits of a legacy archive's own columns and of its bucket (migration 0309), read by every door that writes one. */
export const LegacyArchiveLimits = {
	longestSourceSystem: 120,
	longestExportReference: 200,
	longestTableName: 128,
	longestColumnName: 128,
	longestColumnType: 128,
	mostColumns: 1024,
	mostDeclaredRows: Number.MAX_SAFE_INTEGER,
	longestContainer: 128,
	longestFilePath: 1024,
	largestPieceByteCount: 5 * gigabyte,
	largestPieceGigabytes: 5,
	mostPieces: 100_000,
	mostLinksGranted: 500,
	mostMissingNamed: 20
} as const;

/** How the rows of an archive's tables are loaded and read (migration 0371): a batch at a time, a page at a time. */
export const LegacyArchiveRowLimits = {
	rowsPerLoadingBatch: 500,
	loadingMillisecondsPerCall: 60_000,
	rowsPerPage: 50,
	longestSearch: 200
} as const;

/** How a legacy archive's stored files are listed and opened: a folder at a time, through links that soon expire. */
export const LegacyArchiveFileLimits = {
	filesPerPage: 100,
	mostFoldersListed: 500,
	clickThroughLinkSeconds: 60,
	connectorLinkSeconds: 10 * 60
} as const;

/** A SHA-256 checksum as the export's files are fingerprinted: 64 lower-case hexadecimal characters. */
export const sha256Pattern = /^[0-9a-f]{64}$/;

/** The files beside the tables that keep the SQL itself: the whole database, its schema and the export's own counts. */
export const keptSqlFileNames = ['database.bacpac', 'schema.md', 'README.md'] as const;

export type KeptSqlFileName = (typeof keptSqlFileNames)[number];

/** The kept SQL file only an administrator downloads, since it holds the values the CSVs leave empty. */
export const administratorsOnlySqlFile: KeptSqlFileName = 'database.bacpac';

/** Storage keeps a signed upload link open for two hours, and the grant says so. */
export const legacyUploadLinkLifetimeHours = 2;

/** The list of upload links is fetched by the person's script within the same two hours. */
export const sendingListLifetimeSeconds = legacyUploadLinkLifetimeHours * 60 * 60;
