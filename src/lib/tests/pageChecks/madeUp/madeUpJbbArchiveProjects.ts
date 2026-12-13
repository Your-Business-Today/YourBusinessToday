import { jbbArchiveProject, madeUpJbbArchive, madeUpJbbArchiveId } from './madeUpJbbArchive';
import { madeUpStaffMember } from './madeUpStaffMember';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';

export const alderRowId = 'mu-project-alder';

const madeUpProject = (projectId: string, reference: string, name: string, stage: string, more: Record<string, string>) => ({
	ProjectId: projectId,
	Reference: reference,
	Name: name,
	ClientName: 'Harbour Homes',
	Organisation: '0',
	Stage: stage,
	ProjectManagerEmail: 'pm@made-up.example',
	CreatedAt: '2026-01-12T09:00:00.0000000+00:00',
	IsOnLegalHold: 'false',
	NextExpectedValuationDate: '',
	ValuationCycle: '0',
	PartyKind: '0',
	...more
});

const projects = [
	madeUpProject(alderRowId, 'MUB-2026-001', 'Alder Row', '4', {
		NextExpectedValuationDate: '2026-11-04T00:00:00.0000000+00:00',
		ValuationCycle: '2',
		SiteManagerName: 'Sam Field',
		AddressLine: '1 Alder Row',
		Town: 'Madeton',
		Postcode: 'MU1 1AA'
	}),
	madeUpProject('mu-project-birch', 'MUB-2026-002', 'Birch Lane', '3', {}),
	madeUpProject('mu-project-cedar', 'MUB-2025-009', 'Cedar Court', '7', {})
];

const exportedTables: Record<string, Record<string, string>[]> = {
	Projects: projects,
	ValuationClaims: [{ ValuationClaimId: 'mu-claim-1', ProjectId: alderRowId, LockedAt: '2026-11-05T10:00:00.0000000+00:00' }],
	ProjectRetentions: [{ ProjectRetentionId: 'mu-ret-1', ProjectId: alderRowId, RetentionPercent: '5', DefectsPeriodMonths: '12' }],
	ProjectContracts: [
		{ ProjectContractId: 'mu-con-1', ProjectId: alderRowId, ContractForm: 'Made-up Minor Works', ContractSum: '250000.00' }
	],
	ProjectContractAmendments: [
		{
			ProjectContractAmendmentId: 'mu-amd-1',
			ProjectId: alderRowId,
			Title: 'Revised start date',
			AmendmentDate: '2026-02-01T00:00:00.0000000+00:00'
		}
	],
	ProjectContacts: [
		{ ContactId: 'mu-contact-1', ProjectId: alderRowId, Name: 'Robin Ash', Email: 'robin@made-up.example', Role: '1', Routing: '2' }
	]
};

const tableIdOf = (place: number) => `99999999-9999-4999-8999-0000000005${String(place).padStart(2, '0')}`;

const tableRows = Object.entries(exportedTables).map(([tableName, rows], place) => ({
	id: tableIdOf(place),
	archive_id: madeUpJbbArchiveId,
	table_name: tableName,
	columns: Object.keys(rows[0]).map((name) => ({ name, type: 'nvarchar(400)' })),
	declared_row_count: rows.length,
	loaded_row_count: rows.length,
	arrived_at: '2026-12-10T09:40:00Z',
	rows_loaded_at: '2026-12-10T09:50:00Z'
}));

const rowRows = Object.values(exportedTables).flatMap((rows, place) =>
	rows.map((fields, rowPlace) => ({
		archive_table_id: tableIdOf(place),
		row_number: rowPlace + 1,
		fields,
		row_words: Object.values(fields).join(' ').toLowerCase()
	}))
);

/** The archive's project keeping a made-up export of three projects, the first with its settings kept in full. */
export function jbbArchiveProjectsHolding(): MadeUpData {
	const tables = {
		projects: [jbbArchiveProject],
		legacy_archives: [madeUpJbbArchive],
		legacy_archive_tables: tableRows,
		legacy_archive_rows: rowRows
	};
	return madeUpTogether(madeUpStaffMember, { tables });
}
