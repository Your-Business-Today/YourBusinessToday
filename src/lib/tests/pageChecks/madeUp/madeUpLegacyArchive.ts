import { archiveFileTables, archiveStoredTexts } from './madeUpLegacyArchiveFiles';
import { madeUpProjectId, projectHolding } from './madeUpProject';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

export const madeUpArchivedTableId = '99999999-9999-4999-8999-000000000371';
export const madeUpArchiveId = '99999999-9999-4999-8999-000000000309';

const archiveId = madeUpArchiveId;
const jobsCsvArrivedAt = '2026-12-03T15:20:00Z';

const archive = {
	id: archiveId,
	project_id: madeUpProjectId,
	source_system: 'Jewel Bespoke Build portal',
	export_reference: 'export-42',
	export_built_at: '2026-12-03T14:05:00Z',
	loaded_by: null,
	started_at: '2026-12-03T15:00:00Z',
	laid_out_at: '2026-12-03T15:01:00Z',
	completed_at: '2026-12-03T15:30:00Z'
};

const jobsColumns = [{ name: 'Title', type: 'nvarchar(200)' }, { name: 'Client', type: 'nvarchar(120)' }];

function jobsTable(loadedRowCount: number): MadeUpRow {
	const isLoaded = loadedRowCount > 0;
	return {
		id: madeUpArchivedTableId,
		archive_id: archiveId,
		table_name: 'Jobs',
		columns: jobsColumnsWithSurvey,
		declared_row_count: 3,
		loaded_row_count: loadedRowCount,
		arrived_at: jobsCsvArrivedAt,
		rows_loaded_at: isLoaded ? '2026-12-03T15:40:00Z' : null
	};
}

const jobsColumnsWithSurvey = [...jobsColumns, { name: 'Survey', type: 'nvarchar(400)' }];

const jobs = [
	{ Title: 'Kitchen refit', Client: 'Harbour Homes', Survey: '' },
	{ Title: 'Loft, with dormer', Client: 'Meadow Builds', Survey: 'documents/jobs/1947/survey.pdf' },
	{ Title: 'Oak staircase', Client: 'Harbour Homes', Survey: '' }
];

const jobRows = jobs.map((fields, place) => ({
	archive_table_id: madeUpArchivedTableId,
	row_number: place + 1,
	fields,
	row_words: Object.values(fields).join(' ').toLowerCase()
}));

/** The made-up project keeping a finished archive whose Jobs table has its three rows loaded, or none loaded yet. */
export function legacyArchiveHolding(isLoaded: boolean): MadeUpData {
	const tables = {
		legacy_archives: [archive],
		legacy_archive_tables: [jobsTable(isLoaded ? 3 : 0)],
		legacy_archive_rows: isLoaded ? jobRows : [],
		...archiveFileTables(archiveId)
	};
	const storedTexts = archiveStoredTexts(madeUpProjectId, archiveId);
	return madeUpTogether(projectHolding([]), { tables, storedTexts });
}

/** The made-up project keeping no archive. */
export function noLegacyArchiveHolding(): MadeUpData {
	return madeUpTogether(projectHolding([]), { tables: { legacy_archives: [], legacy_archive_tables: [], legacy_archive_rows: [] } });
}
