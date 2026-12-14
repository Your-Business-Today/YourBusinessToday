import { archivedFileLinkSchema, archivedFilesSchema, oneLegacyArchiveSchema } from './legacyArchiveSchemas';
import { legacyArchiveFileActionNames } from './describeLegacyArchiveFiles';
import { linkArchivedFile, listArchivedFiles, readArchivedSql } from './legacyArchiveFileRuns';
import type { McpAction } from '../actionTypes';

const projectsArea = 'projects';
const everyone = 'everyone';

const onlyRead = 'The archive only reads: its files are kept exactly as exported, and nothing here changes them.';

/** The connector actions that read a legacy archive's stored files and its SQL, as the project's Legacy data tab shows them. */
export const legacyArchiveFileActions: McpAction[] = [
	{
		name: legacyArchiveFileActionNames.files,
		area: projectsArea,
		audience: everyone,
		isWrite: false,
		summary: 'a legacy archive’s stored files by container and folder, each with its id and size',
		guidance: onlyRead,
		inputSchema: archivedFilesSchema,
		run: listArchivedFiles
	},
	{
		name: legacyArchiveFileActionNames.link,
		area: projectsArea,
		audience: everyone,
		isWrite: false,
		summary: 'a link to one stored file of a legacy archive, to open or download it, that lasts ten minutes',
		guidance: onlyRead,
		inputSchema: archivedFileLinkSchema,
		run: linkArchivedFile
	},
	{
		name: legacyArchiveFileActionNames.sql,
		area: projectsArea,
		audience: everyone,
		isWrite: false,
		summary: 'a legacy archive’s SQL: its schema and README in full, each SQL file’s size and SHA-256, and the database backup’s link for an administrator',
		guidance: `${onlyRead} The database backup holds the values the CSVs leave empty, so only an administrator is given its link.`,
		inputSchema: oneLegacyArchiveSchema,
		run: readArchivedSql
	}
];
