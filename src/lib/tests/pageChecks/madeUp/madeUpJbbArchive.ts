import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
import { madeUpStaffMember } from './madeUpStaffMember';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';

export const madeUpJbbArchiveId = '99999999-9999-4999-8999-000000000404';

export const jbbArchiveProject = {
	id: jbbArchiveSite.projectId,
	name: 'Made-up Builders Portal',
	owner_id: madeUpViewer.id,
	status: 'on_hold'
};

export const madeUpJbbArchive = {
	id: madeUpJbbArchiveId,
	project_id: jbbArchiveSite.projectId,
	source_system: 'Made-up Builders portal',
	export_reference: 'export-7',
	export_built_at: '2026-12-10T09:00:00Z',
	loaded_by: null,
	started_at: '2026-12-10T09:30:00Z',
	laid_out_at: '2026-12-10T09:31:00Z',
	completed_at: '2026-12-10T10:15:00Z'
};

const table = (id: string, tableName: string, rowCount: number) => ({
	id: `99999999-9999-4999-8999-00000000040${id}`,
	archive_id: madeUpJbbArchiveId,
	table_name: tableName,
	columns: [{ name: 'Name', type: 'nvarchar(200)' }],
	declared_row_count: rowCount,
	loaded_row_count: rowCount,
	arrived_at: '2026-12-10T09:40:00Z',
	rows_loaded_at: '2026-12-10T09:50:00Z'
});

/** The archive's project, which the made-up viewer is on, keeping a finished made-up export of two tables. */
export function jbbArchiveHolding(): MadeUpData {
	const tables = {
		projects: [jbbArchiveProject],
		legacy_archives: [madeUpJbbArchive],
		legacy_archive_tables: [table('5', 'Projects', 4), table('6', 'Requests', 1250)]
	};
	return madeUpTogether(madeUpStaffMember, { tables });
}

/** The archive's project, which the made-up viewer is on, before any export has arrived. */
export function jbbArchiveAwaitingHolding(): MadeUpData {
	return madeUpTogether(madeUpStaffMember, { tables: { projects: [jbbArchiveProject], legacy_archives: [], legacy_archive_tables: [] } });
}
