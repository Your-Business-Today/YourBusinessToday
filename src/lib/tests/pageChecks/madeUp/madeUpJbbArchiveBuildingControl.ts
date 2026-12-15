import { jbbArchiveHoldingOf } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const keptDate = (day: string) => `${day}T09:00:00.0000000+00:00`;
const caseId = 'mu-bc-case-1';

/** The made-up inspection stage the building control page links to. */
export const madeUpInspectionId = 'mu-bc-inspection-1';

const madeUpFile = (fileId: string, fileName: string, more: Record<string, string>) => ({
	BuildingControlAttachmentId: fileId,
	ProjectId: alderRowId,
	BuildingControlCaseId: '',
	BuildingControlInspectionId: '',
	Kind: '0',
	FileName: fileName,
	ContentType: 'image/jpeg',
	FileSizeBytes: '2516582',
	BlobRef: `building-control/${fileId}/${fileName}`,
	Source: '0',
	AddedAt: keptDate('2026-10-06'),
	AddedByEmail: 'site@made-up.example',
	...more
});

const buildingControlTables = {
	BuildingControlCases: [
		{
			BuildingControlCaseId: caseId,
			ProjectId: alderRowId,
			Number: '1',
			Regime: '0',
			BodyName: 'Made-up Building Control Partnership',
			BodyReference: 'MU-BC-123',
			ContactName: 'Made-up inspector',
			ContactEmail: 'inspector@made-up.example',
			ContactPhone: '',
			Status: '1',
			NoticeSubmittedOn: keptDate('2026-09-01'),
			AcceptedOn: keptDate('2026-09-10'),
			CompletionCertifiedOn: '',
			Notes: 'Made-up notes on the case.'
		}
	],
	BuildingControlInspections: [
		{
			BuildingControlInspectionId: madeUpInspectionId,
			BuildingControlCaseId: caseId,
			ProjectId: alderRowId,
			Number: '1',
			StageName: 'Made-up foundations',
			Status: '3',
			BookedFor: keptDate('2026-10-05'),
			InspectedAt: keptDate('2026-10-06'),
			OutcomeNotes: 'Made-up passed with no actions.',
			InspectorName: 'Made-up inspector',
			DisplayOrder: '1',
			RaisedByEmail: 'site@made-up.example',
			RaisedAt: keptDate('2026-09-20')
		}
	],
	BuildingControlAttachments: [
		madeUpFile('mu-bc-file-notice', 'made-up-notice.pdf', { BuildingControlCaseId: caseId, Kind: '2', ContentType: 'application/pdf', FileSizeBytes: '317952' }),
		madeUpFile('mu-bc-file-photo', 'made-up-trench.jpg', { BuildingControlInspectionId: madeUpInspectionId }),
		madeUpFile('mu-bc-file-report', 'made-up-report.pdf', { BuildingControlInspectionId: madeUpInspectionId, Kind: '3', ContentType: 'application/pdf', FileSizeBytes: '812' })
	]
};

/** The archive's project keeping a made-up export with one building control case, its notice and one inspected stage. */
export function jbbArchiveBuildingControlHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...buildingControlTables });
}
