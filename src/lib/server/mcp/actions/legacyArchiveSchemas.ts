import { LegacyArchiveFileLimits, LegacyArchiveLimits, LegacyArchiveRowLimits } from '$lib/legacyArchives/legacyArchiveLimits';
import { objectSchema, textField } from '../actionTypes';

const { longestSourceSystem, longestExportReference } = LegacyArchiveLimits;

const archiveIdField = textField('The archive id, as start_legacy_archive gives it');

export const startLegacyArchiveSchema = objectSchema(
	{
		projectId: textField('The project the archive is kept on, as list_projects gives it'),
		sourceSystem: textField(`The system the export came from, such as Jewel Bespoke Build portal, at most ${longestSourceSystem} characters`),
		exportReference: textField(`The export's own reference or name, as its README.md gives it, at most ${longestExportReference} characters`),
		exportBuiltAt: textField('When the export was built, as an ISO date and time such as 2026-12-03T14:05:00Z')
	},
	['projectId', 'sourceSystem', 'exportReference', 'exportBuiltAt']
);

export const oneLegacyArchiveSchema = objectSchema({ archiveId: archiveIdField }, ['archiveId']);

const tableIdField = textField('The archived table id, as list_legacy_archive_tables gives it');

export const projectArchivesSchema = objectSchema({ projectId: textField('The project, as list_projects gives it') }, ['projectId']);

export const archivedRowsSchema = objectSchema(
	{
		tableId: tableIdField,
		pageNumber: { type: 'number', description: `The page of rows, from 1, ${LegacyArchiveRowLimits.rowsPerPage} rows a page` },
		sortColumn: textField('One of the table’s columns to sort by; left out, the rows come in the order of the CSV'),
		direction: textField('ascending or descending, ascending when left out'),
		search: textField(`Words to find in any column of the whole table, at most ${LegacyArchiveRowLimits.longestSearch} characters`)
	},
	['tableId']
);

export const archivedRowSchema = objectSchema(
	{ tableId: tableIdField, rowNumber: { type: 'number', description: 'The row’s place in the CSV, from 1, as read_legacy_archive_rows gives it' } },
	['tableId', 'rowNumber']
);

export const archivedFilesSchema = objectSchema(
	{
		archiveId: archiveIdField,
		container: textField('A container to open, as the containers list names it; left out, the archive’s containers are listed'),
		folder: textField('A folder of that container, as the list names it; left out, the top of the container'),
		pageNumber: { type: 'number', description: `The page of the folder’s files, from 1, ${LegacyArchiveFileLimits.filesPerPage} files a page` }
	},
	['archiveId']
);

export const archivedFileLinkSchema = objectSchema(
	{
		fileId: textField('The stored file id, as list_legacy_archive_files gives it'),
		download: { type: 'boolean', description: 'true for a link that downloads the file under its own name; left out, a link that opens it' }
	},
	['fileId']
);
