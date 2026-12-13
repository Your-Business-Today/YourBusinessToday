import { legacyArchiveHolding, madeUpArchivedTableId, noLegacyArchiveHolding } from '../madeUp/madeUpLegacyArchive';
import { madeUpProjectId } from '../madeUp/madeUpProject';
import type { PageAgreement } from './pageAgreement';

export const legacyDataAddress = `/projects/${madeUpProjectId}/legacy-data`;
const tableAddress = `${legacyDataAddress}/${madeUpArchivedTableId}`;

export const legacyDataAgreement: PageAgreement = {
	route: '/projects/[projectId]/legacy-data',
	agreed:
		'The archives a project keeps of a shut-down system, each with its tables, their row counts and whether the rows loaded equal the export, ' +
		'its stored files by container, and its SQL backup with its schema and README to read and the backup for an administrator alone.',
	visits: [
		{
			name: 'keeping an archive with its rows loaded',
			address: legacyDataAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => legacyArchiveHolding(true),
			mustShow: ['Legacy data', 'Jewel Bespoke Build portal', 'Jobs', 'All 3 rows loaded, as the export declared', 'Stored files', 'SQL backup', 'database.bacpac'],
			mustOffer: ['Jobs', 'documents', 'Read', 'Download']
		},
		{
			name: 'keeping no archive',
			address: legacyDataAddress,
			isSignedIn: true,
			isEmpty: true,
			madeUp: noLegacyArchiveHolding,
			mustShow: ['No legacy archive'],
			mustOffer: ['Back to the project']
		}
	]
};

export const legacyDataTableAgreement: PageAgreement = {
	route: '/projects/[projectId]/legacy-data/[tableId=uuid]',
	agreed: 'One archived table as a page of its rows, every column as exported, searched across the whole table and sorted by any column.',
	visits: [
		{
			name: 'with its rows loaded',
			address: tableAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => legacyArchiveHolding(true),
			mustShow: ['Jobs', 'Loft, with dormer', 'Meadow Builds', 'Search the whole table'],
			mustOffer: ['Show rows', 'Back to the tables']
		},
		{
			name: 'before its rows are loaded',
			address: tableAddress,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => legacyArchiveHolding(false),
			mustShow: ['No rows of this table are loaded yet.', '0 of 3 rows loaded so far'],
			mustOffer: ['Back to the tables']
		}
	]
};

export const legacyDataRowAgreement: PageAgreement = {
	route: '/projects/[projectId]/legacy-data/[tableId=uuid]/[rowNumber]',
	agreed: 'One row of an archived table in full, every column with the value the export gave it.',
	visits: [
		{
			name: 'a loaded row',
			address: `${tableAddress}/2`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => legacyArchiveHolding(true),
			mustShow: ['Jobs, row 2', 'Loft, with dormer', 'Meadow Builds'],
			mustOffer: ['Back to Jobs', 'Open survey.pdf']
		}
	]
};
