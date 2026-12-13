import { archivedRowSchema, archivedRowsSchema, projectArchivesSchema } from './legacyArchiveSchemas';
import { legacyArchiveReadingActionNames } from './describeLegacyArchiveReading';
import { listArchivedTables, readOneRow, readRowsPage } from './legacyArchiveReadRuns';
import type { McpAction } from '../actionTypes';

const projectsArea = 'projects';
const everyone = 'everyone';

const onlyRead = 'The archive only reads: its rows are kept exactly as exported, and nothing here changes them.';

/** The connector actions that read a legacy archive's tables, as the project's Legacy data tab shows them. */
export const legacyArchiveReadActions: McpAction[] = [
	{
		name: legacyArchiveReadingActionNames.tables,
		area: projectsArea,
		audience: everyone,
		isWrite: false,
		summary: 'the legacy archives kept on a project, each with its tables, their row counts and how far their rows are loaded',
		guidance: onlyRead,
		inputSchema: projectArchivesSchema,
		run: listArchivedTables
	},
	{
		name: legacyArchiveReadingActionNames.rows,
		area: projectsArea,
		audience: everyone,
		isWrite: false,
		summary: 'a page of an archived table’s rows, sorted by any column and searched across the whole table',
		guidance: onlyRead,
		inputSchema: archivedRowsSchema,
		run: readRowsPage
	},
	{
		name: legacyArchiveReadingActionNames.row,
		area: projectsArea,
		audience: everyone,
		isWrite: false,
		summary: 'one row of an archived table in full, every column with the value the export gave it',
		guidance: onlyRead,
		inputSchema: archivedRowSchema,
		run: readOneRow
	}
];
