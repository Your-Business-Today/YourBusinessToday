import { jbbArchiveHoldingOf } from './madeUpJbbArchiveExport';
import { madeUpJbbArchiveId } from './madeUpJbbArchive';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

const keptDate = (day: string) => `${day}T09:00:00.0000000+00:00`;

/** The made-up drawing the register links to, with two revisions and an extraction. */
export const madeUpDocumentId = 'mu-drawing-plan';

const keptPlanPath = `${alderRowId}/${madeUpDocumentId}/mu-revision-b/made-up-ground-floor-plan-rev-b.pdf`;

const madeUpRevision = (revisionId: string, documentId: string, more: Record<string, string>) => ({
	DrawingRevisionId: revisionId,
	DrawingId: documentId,
	RevisionLabel: '',
	FileName: '',
	IssuedByEmail: '',
	ReceivedAt: keptDate('2026-09-01'),
	SupersededAt: '',
	IsAmbiguous: 'false',
	ViewCount: '0',
	ApprovalStatus: '0',
	BlobRef: '',
	ContentType: 'application/pdf',
	FileSizeBytes: '524288',
	ApprovedByEmail: '',
	ApprovedAt: '',
	MetadataExtractedAt: '',
	AnalysedAt: '',
	...more
});

const documentTables = {
	DrawingFolders: [
		{ DrawingFolderId: 'mu-folder-architect', ProjectId: alderRowId, Name: 'Made-up Architectural', CreatedAt: keptDate('2026-08-28'), ParentDrawingFolderId: '' },
		{ DrawingFolderId: 'mu-folder-plans', ProjectId: alderRowId, Name: 'Made-up Plans', CreatedAt: keptDate('2026-08-28'), ParentDrawingFolderId: 'mu-folder-architect' }
	],
	Drawings: [
		{ DrawingId: madeUpDocumentId, ProjectId: alderRowId, DrawingCode: 'MU-A-100', Title: 'Made-up ground floor plan', CurrentApprovedRevisionLabel: 'A', CreatedAt: keptDate('2026-08-28'), DrawingFolderId: 'mu-folder-plans' },
		{ DrawingId: 'mu-drawing-report', ProjectId: alderRowId, DrawingCode: '', Title: '', CurrentApprovedRevisionLabel: '', CreatedAt: keptDate('2026-09-03'), DrawingFolderId: '' }
	],
	DrawingRevisions: [
		madeUpRevision('mu-revision-a', madeUpDocumentId, { RevisionLabel: 'A', FileName: 'made-up-ground-floor-plan-rev-a.pdf', ApprovalStatus: '1', ApprovedByEmail: 'pm@made-up.example', ApprovedAt: keptDate('2026-09-02') }),
		madeUpRevision('mu-revision-b', madeUpDocumentId, {
			RevisionLabel: 'B',
			FileName: 'made-up-ground-floor-plan-rev-b.pdf',
			IssuedByEmail: 'architect@made-up.example',
			ReceivedAt: keptDate('2026-10-13'),
			ViewCount: '3',
			BlobRef: keptPlanPath,
			MetadataExtractedAt: keptDate('2026-10-13')
		}),
		madeUpRevision('mu-revision-report', 'mu-drawing-report', { FileName: 'made-up-drainage-report.pdf', ReceivedAt: keptDate('2026-09-03') })
	],
	DrawingExtractions: [
		{ DrawingExtractionId: 'mu-extraction-b', DrawingRevisionId: 'mu-revision-b', DrawingId: madeUpDocumentId, ProjectId: alderRowId, Status: '2', CompletedAt: keptDate('2026-10-13'), PageCount: '1', DimensionCount: '1', CalloutCount: '1', ShapeCount: '1', MarkupCount: '0', Scale: '1:50', MarkupsNote: '' }
	],
	DrawingDimensions: [
		{ DrawingDimensionId: 'mu-dimension-1', DrawingExtractionId: 'mu-extraction-b', DrawingRevisionId: 'mu-revision-b', Page: '1', ValueMm: '4200', Axis: 'Horizontal', FromX: '100', FromY: '200', ToX: '4300', ToY: '200' }
	],
	DrawingCallouts: [{ DrawingCalloutId: 'mu-callout-1', DrawingExtractionId: 'mu-extraction-b', DrawingRevisionId: 'mu-revision-b', Page: '1', X: '1500', Y: '900', Text: 'Made-up new opening in existing wall' }],
	DrawingShapes: [
		{ DrawingShapeId: 'mu-shape-1', DrawingExtractionId: 'mu-extraction-b', DrawingRevisionId: 'mu-revision-b', Page: '1', PointCount: '4', IsRectangle: 'true', HasCurves: 'false', CentreX: '2200', CentreY: '1100', WidthMm: '4200', HeightMm: '3600', PerimeterMm: '15600', AreaSqM: '15.12' }
	]
};

const storedPlanFile: MadeUpRow = {
	id: '99999999-9999-4999-8999-000000000801',
	archive_id: madeUpJbbArchiveId,
	container: 'drawings',
	file_path: keptPlanPath,
	folder_path: keptPlanPath.slice(0, keptPlanPath.lastIndexOf('/')),
	byte_count: 524288,
	sha256: '7'.repeat(64),
	arrived_at: '2026-12-03T15:20:00Z'
};

/** The archive's project keeping a made-up register: a plan in a sub-folder with an approved and a newer revision, and an untitled report. */
export function jbbArchiveDocumentsHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...documentTables }, [storedPlanFile]);
}

/** The archive's project with no documents on its register. */
export function jbbArchiveNoDocumentsHolding(): MadeUpData {
	return jbbArchiveHoldingOf(projectTables);
}
